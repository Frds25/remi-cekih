const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const WebSocket = require('ws');
const game = require('./game');

const PORT = process.env.PORT || 3000;
process.on('uncaughtException', (err) => { console.error('Uncaught exception:', err); });
process.on('unhandledRejection', (err) => { console.error('Unhandled rejection:', err); });
const TURN_MS = 30000;
const rooms = new Map();
const SERVER_BOOT_ID = crypto.randomBytes(6).toString('hex');
let _shuttingDown = false;
const ADMIN_PIN = process.env.ADMIN_PIN || '252004';
let _rtcEpochSeq = 1;
const nextRtcEpoch = () => ++_rtcEpochSeq;

function getRtcConfig() {
  if (process.env.RTC_ICE_SERVERS_JSON) {
    try {
      const parsed = JSON.parse(process.env.RTC_ICE_SERVERS_JSON);
      if (Array.isArray(parsed) && parsed.length) return { iceServers: parsed, iceCandidatePoolSize: 4 };
    } catch {}
  }
  const iceServers = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
    {
      urls: [
        'turn:free.expressturn.com:3478',
        'turn:free.expressturn.com:3478?transport=tcp'
      ],
      username: process.env.TURN_USERNAME || '000000002112301789',
      credential: process.env.TURN_CREDENTIAL || 'HsWldrBivHMAEtF1lHwrgnPScdM='
    }
  ];
  if (process.env.TURN_URLS) {
    const urls = process.env.TURN_URLS.split(',').map((s) => s.trim()).filter(Boolean);
    if (urls.length) {
      const turnEntry = { urls };
      if (process.env.TURN_USERNAME) turnEntry.username = process.env.TURN_USERNAME;
      if (process.env.TURN_CREDENTIAL) turnEntry.credential = process.env.TURN_CREDENTIAL;
      iceServers.push(turnEntry);
    }
  }
  return { iceServers, iceCandidatePoolSize: 4 };
}

const DATA_DIR = process.env.DATA_DIR || (fs.existsSync('/data') ? '/data' : __dirname);
try { if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true }); } catch {}
const LEADERBOARD_FILE = path.join(DATA_DIR, 'leaderboard.json');
const TRAFFIC_FILE = path.join(DATA_DIR, 'traffic_stats.json');
const SNAPSHOT_FILE = path.join(DATA_DIR, 'rooms_snapshot.json');
const leaderboard = new Map();

function getWeekKeyWIB(ts = Date.now()) {
  const d = new Date(ts + 7 * 3600 * 1000);
  const day = d.getUTCDay();
  const diffToMon = (day + 6) % 7;
  d.setUTCDate(d.getUTCDate() - diffToMon);
  return d.toISOString().slice(0, 10);
}

let leaderboardWeekKey = getWeekKeyWIB();
let trafficStats = {
  weekKey: getWeekKeyWIB(),
  uniqueIds: [],
  totalVisits: 0,
  roomsCreated: 0,
  roundsPlayed: 0,
  matchesFinished: 0,
  peakConcurrent: 0
};
let _trafficSaveTimer = null;

function saveTrafficStats() {
  try {
    fs.writeFileSync(TRAFFIC_FILE, JSON.stringify(trafficStats, null, 2));
  } catch {}
}

function scheduleTrafficSave() {
  if (_trafficSaveTimer) return;
  _trafficSaveTimer = setTimeout(() => {
    _trafficSaveTimer = null;
    saveTrafficStats();
  }, 5000);
}

function loadTrafficStats() {
  try {
    const curWeek = getWeekKeyWIB();
    if (fs.existsSync(TRAFFIC_FILE)) {
      const raw = JSON.parse(fs.readFileSync(TRAFFIC_FILE, 'utf8'));
      if (raw && raw.weekKey === curWeek) {
        trafficStats = {
          weekKey: curWeek,
          uniqueIds: Array.isArray(raw.uniqueIds) ? raw.uniqueIds.slice(0, 5000) : [],
          totalVisits: Number(raw.totalVisits) || 0,
          roomsCreated: Number(raw.roomsCreated) || 0,
          roundsPlayed: Number(raw.roundsPlayed) || 0,
          matchesFinished: Number(raw.matchesFinished) || 0,
          peakConcurrent: Number(raw.peakConcurrent) || 0
        };
        return;
      }
    }
    trafficStats.weekKey = curWeek;
    saveTrafficStats();
  } catch {}
}

function ensureWeeklyFreshness() {
  const curWeek = getWeekKeyWIB();
  if (trafficStats.weekKey !== curWeek) {
    trafficStats = {
      weekKey: curWeek,
      uniqueIds: [],
      totalVisits: 0,
      roomsCreated: 0,
      roundsPlayed: 0,
      matchesFinished: 0,
      peakConcurrent: 0
    };
    saveTrafficStats();
  }
  if (leaderboardWeekKey !== curWeek) {
    leaderboardWeekKey = curWeek;
    leaderboard.clear();
    saveLeaderboard();
  }
}

function loadLeaderboard() {
  loadTrafficStats();
  try {
    const curWeek = getWeekKeyWIB();
    const repoLb = path.join(__dirname, 'leaderboard.json');
    if (!fs.existsSync(LEADERBOARD_FILE) && DATA_DIR !== __dirname && fs.existsSync(repoLb)) {
      try { fs.copyFileSync(repoLb, LEADERBOARD_FILE); } catch {}
    }
    if (fs.existsSync(LEADERBOARD_FILE)) {
      const raw = JSON.parse(fs.readFileSync(LEADERBOARD_FILE, 'utf8'));
      if (Array.isArray(raw)) {
        leaderboardWeekKey = curWeek;
        for (const item of raw) {
          if (item && item.key && item.name) leaderboard.set(item.key, item);
        }
      } else if (raw && typeof raw === 'object') {
        if (raw.weekKey && raw.weekKey !== curWeek) {
          leaderboardWeekKey = curWeek;
          leaderboard.clear();
          saveLeaderboard();
        } else {
          leaderboardWeekKey = raw.weekKey || curWeek;
          for (const item of (Array.isArray(raw.list) ? raw.list : [])) {
            if (item && item.key && item.name) leaderboard.set(item.key, item);
          }
        }
      }
    }
  } catch {}
}

function saveLeaderboard() {
  try {
    const list = [...leaderboard.values()]
      .sort((a, b) => b.wins - a.wins || b.bestScore - a.bestScore)
      .slice(0, 100);
    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify({ weekKey: leaderboardWeekKey, list }, null, 2));
  } catch {}
}

function buildAdminStatsPayload() {
  ensureWeeklyFreshness();
  let onlineNow = 0;
  for (const c of wss.clients) {
    if (c.readyState === WebSocket.OPEN) onlineNow++;
  }
  return {
    weekKey: trafficStats.weekKey,
    uniquePlayers: trafficStats.uniqueIds.length,
    totalVisits: trafficStats.totalVisits,
    roomsCreated: trafficStats.roomsCreated,
    roundsPlayed: trafficStats.roundsPlayed,
    matchesFinished: trafficStats.matchesFinished,
    peakConcurrent: trafficStats.peakConcurrent,
    onlineNow,
    activeRooms: rooms.size,
    leaderboardCount: leaderboard.size
  };
}

function sanitizeAvatar(av) {
  if (typeof av !== 'string') return '';
  const s = av.trim();
  if (!s.startsWith('data:image/') || s.length > 32000) return '';
  return s;
}

function upsertProfile(name, avatar, stats) {
  const dispName = String(name || '').trim().slice(0, 12);
  if (!dispName || /^Bot\b/i.test(dispName)) return null;
  const key = dispName.toLowerCase();
  const cur = leaderboard.get(key) || {
    key,
    name: dispName,
    roundsPlayed: 0,
    wins: 0,
    ngetoom: 0,
    cekih: 0,
    bestScore: 0,
    avatar: '',
    lastWinAt: 0
  };
  cur.name = dispName;
  if (avatar !== undefined) cur.avatar = sanitizeAvatar(avatar);
  if (stats && typeof stats === 'object') {
    const rp = Number(stats.roundsPlayed) || 0;
    const w = Number(stats.wins) || 0;
    const ck = Number(stats.cekih) || 0;
    const nt = Number(stats.ngetoom) || 0;
    const bs = Number(stats.bestScore) || 0;
    if (rp > (cur.roundsPlayed || 0)) cur.roundsPlayed = rp;
    if (w > (cur.wins || 0)) cur.wins = w;
    if (ck > (cur.cekih || 0)) cur.cekih = ck;
    if (nt > (cur.ngetoom || 0)) cur.ngetoom = nt;
    if (bs > (cur.bestScore || 0)) cur.bestScore = bs;
  }
  leaderboard.set(key, cur);
  saveLeaderboard();
  return cur;
}

function recordHumanRoundResult(player, isRoundWinner, mode, isMatchEnd = false, isMatchWinner = false) {
  if (!player || player.isBot) return;
  const dispName = String(player.originalName || player.name || '').trim().slice(0, 12);
  if (!dispName || /^Bot\b/i.test(dispName)) return;
  const key = dispName.toLowerCase();
  const cur = leaderboard.get(key) || {
    key,
    name: dispName,
    roundsPlayed: 0,
    wins: 0,
    ngetoom: 0,
    cekih: 0,
    bestScore: 0,
    avatar: player.avatar || '',
    lastWinAt: 0
  };
  cur.name = dispName;
  if (player.avatar) cur.avatar = player.avatar;
  if (isRoundWinner) {
    if (mode === 'ngetoom') cur.ngetoom = (cur.ngetoom || 0) + 1;
    if (mode === 'cekih') cur.cekih = (cur.cekih || 0) + 1;
  }
  if (isMatchEnd) {
    cur.roundsPlayed = (cur.roundsPlayed || 0) + 1;
    if (isMatchWinner) {
      cur.wins = (cur.wins || 0) + 1;
      cur.lastWinAt = Date.now();
    }
  }
  if (player.score > (cur.bestScore || 0)) cur.bestScore = player.score;
  leaderboard.set(key, cur);
  saveLeaderboard();
}

function getTopLeaderboard(limit = 10) {
  ensureWeeklyFreshness();
  return [...leaderboard.values()]
    .filter((p) => (p.wins || 0) > 0)
    .sort((a, b) => b.wins - a.wins || b.bestScore - a.bestScore || b.lastWinAt - a.lastWinAt)
    .slice(0, limit)
    .map(({ name, roundsPlayed, wins, ngetoom, cekih, bestScore, avatar }) => ({
      name,
      roundsPlayed: roundsPlayed || wins || 0,
      wins: wins || 0,
      ngetoom: ngetoom || 0,
      cekih: cekih || 0,
      bestScore: bestScore || 0,
      avatar: avatar || ''
    }));
}

loadLeaderboard();


function createPlayer(ws, name, isBot = false, avatar = '') {
  return {
    ws,
    avatar: isBot ? '' : sanitizeAvatar(avatar),
    name,
    originalName: name,
    token: isBot ? null : crypto.randomBytes(8).toString('hex'),
    score: 0,
    hand: [],
    melds: [],
    took: false,
    cekih: false,
    deadPenalty: 0,
    micOn: false,
    rtcEpoch: 1,
    ready: !!isBot,
    isBot
  };
}

const ALLOWED_TARGETS = [350, 400, 450];
const ALLOWED_TURN_SECS = [15, 30, 45];

function sanitizeRoomSettings(targetScore, turnSec) {
  const ts = ALLOWED_TARGETS.includes(Number(targetScore)) ? Number(targetScore) : 400;
  const sec = ALLOWED_TURN_SECS.includes(Number(turnSec)) ? Number(turnSec) : 30;
  return { targetScore: ts, turnMs: sec * 1000 };
}

function createRoom(code, targetScore = 400, turnSec = 30) {
  const cfg = sanitizeRoomSettings(targetScore, turnSec);
  const room = {
    code,
    phase: 'lobby',
    round: 0,
    dealer: 0,
    turn: 0,
    step: 'draw',
    lock: false,
    finalRoundTurn: false,
    targetScore: cfg.targetScore,
    turnMs: cfg.turnMs,
    hostToken: null,
    deck: [],
    discard: [],
    deadCards: [],
    lastDiscard: null,
    players: [null, null, null, null],
    spectators: [],
    deadline: 0,
    log: 'Menunggu pemain lain bergabung...',
    roundSummary: null,
    matchWinner: null,
    botTimer: null,
    botCekihTimer: null,
    nextRoundTimer: null
  };
  rooms.set(code, room);
  ensureWeeklyFreshness();
  trafficStats.roomsCreated++;
  scheduleTrafficSave();
  return room;
}

function clearRoomTimers(room) {
  clearTimeout(room.botTimer);
  clearTimeout(room.botCekihTimer);
  clearTimeout(room.nextRoundTimer);
  clearTimeout(room.emptyCleanupTimer);
  clearTimeout(room.resumeAfterUpdateTimer);
  room.emptyCleanupTimer = null;
  room.resumeAfterUpdateTimer = null;
  room.dealUntil = 0;
  if (Array.isArray(room.players)) {
    room.players.forEach((pl) => { if (pl) clearTimeout(pl.lobbyDisconnectTimer); });
  }
}

function closeRoom(room, reasonMsg = 'Room ditutup karena sudah tidak ada pemain.') {
  if (!room) return;
  clearRoomTimers(room);
  if (Array.isArray(room.spectators) && room.spectators.length) {
    for (const sp of room.spectators) {
      if (!sp || !sp.ws) continue;
      sp.ws._spectateRoom = null;
      if (sp.ws.readyState === WebSocket.OPEN) {
        try { sp.ws.send(JSON.stringify({ t: 'room_closed', msg: reasonMsg })); } catch {}
      }
    }
    room.spectators = [];
  }
  if (rooms.delete(room.code)) {
    broadcastPresence();
  }
}

function buildPublicPlayersView(room, revealAll) {
  return room.players.map((pl) => {
    if (!pl) return null;
    const lbEntry = !pl.isBot ? leaderboard.get(String(pl.name || '').trim().toLowerCase()) : null;
    return {
      name: pl.name,
      avatar: pl.avatar || '',
      score: pl.score,
      n: pl.hand.length,
      melds: pl.melds,
      cekih: pl.cekih,
      deadPenalty: pl.deadPenalty || 0,
      micOn: !!pl.micOn,
      rtcEpoch: pl.rtcEpoch || 1,
      ready: !!pl.ready,
      isBot: pl.isBot,
      isHost: !!(pl.token && pl.token === room.hostToken),
      openHand: revealAll ? pl.hand : null,
      stats: lbEntry ? {
        roundsPlayed: lbEntry.roundsPlayed || lbEntry.wins || 0,
        wins: lbEntry.wins || 0,
        cekih: lbEntry.cekih || 0,
        ngetoom: lbEntry.ngetoom || 0,
        bestScore: lbEntry.bestScore || 0
      } : null
    };
  });
}

let _snapshotTimer = null;
function saveRoomsSnapshot() {
  saveTrafficStats();
  try {
    const list = [];
    const now = Date.now();
    for (const room of rooms.values()) {
      if (!room || !room.players.some((pl) => pl && !pl.isBot)) continue;
      list.push({
        code: room.code,
        phase: room.phase,
        round: room.round,
        dealer: room.dealer,
        turn: room.turn,
        step: room.step,
        lock: !!room.lock,
        finalRoundTurn: !!room.finalRoundTurn,
        targetScore: room.targetScore || 400,
        turnMs: room.turnMs || TURN_MS,
        hostToken: room.hostToken || null,
        deck: room.deck || [],
        discard: room.discard || [],
        deadCards: room.deadCards || [],
        lastDiscard: room.lastDiscard || null,
        log: room.log || '',
        roundSummary: room.roundSummary || null,
        matchWinner: room.matchWinner || null,
        remainingDeadlineMs: (room.phase === 'play') ? (room.updatePaused && room.pausedRemainingMs ? room.pausedRemainingMs : (room.deadline ? Math.max(5000, room.deadline - now) : 0)) : 0,
        players: room.players.map((pl) => pl ? {
          name: pl.name,
          originalName: pl.originalName || pl.name,
          avatar: pl.avatar || '',
          token: pl.token || null,
          score: pl.score || 0,
          hand: pl.hand || [],
          melds: pl.melds || [],
          took: !!pl.took,
          cekih: !!pl.cekih,
          deadPenalty: pl.deadPenalty || 0,
          ready: !!pl.ready,
          isBot: !!pl.isBot
        } : null)
      });
    }
    fs.writeFileSync(SNAPSHOT_FILE, JSON.stringify({ savedAt: now, rooms: list }), 'utf8');
  } catch (e) {
    console.error('Gagal menyimpan snapshot room:', e && e.message ? e.message : e);
  }
}

function scheduleSnapshotSave() {
  if (_shuttingDown || _snapshotTimer) return;
  _snapshotTimer = setTimeout(() => {
    _snapshotTimer = null;
    saveRoomsSnapshot();
  }, 2000);
}

function restoreRoomsSnapshot() {
  try {
    if (!fs.existsSync(SNAPSHOT_FILE)) return;
    const raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8');
    try { fs.unlinkSync(SNAPSHOT_FILE); } catch {}
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.rooms)) return;
    if (parsed.savedAt && (Date.now() - parsed.savedAt) > 15 * 60 * 1000) return;

    let restored = 0;
    for (const snap of parsed.rooms) {
      if (!snap || !snap.code || rooms.has(snap.code)) continue;
      const room = createRoom(snap.code, snap.targetScore, Math.round((snap.turnMs || TURN_MS) / 1000));
      room.phase = snap.phase || 'lobby';
      room.round = snap.round || 0;
      room.dealer = snap.dealer || 0;
      room.turn = snap.turn || 0;
      room.step = snap.step || 'draw';
      room.lock = !!snap.lock;
      room.finalRoundTurn = !!snap.finalRoundTurn;
      room.hostToken = snap.hostToken || null;
      room.deck = Array.isArray(snap.deck) ? snap.deck : [];
      room.discard = Array.isArray(snap.discard) ? snap.discard : [];
      room.deadCards = Array.isArray(snap.deadCards) ? snap.deadCards : [];
      room.lastDiscard = snap.lastDiscard || null;
      room.log = snap.log || 'Server selesai diperbarui. Melanjutkan permainan...';
      room.roundSummary = snap.roundSummary || null;
      room.matchWinner = snap.matchWinner || null;
      room.deadline = (room.phase === 'play' && snap.remainingDeadlineMs)
        ? (Date.now() + Math.max(5000, Number(snap.remainingDeadlineMs)))
        : (room.phase === 'play' ? Date.now() + (room.turnMs || TURN_MS) : 0);
      room.players = (Array.isArray(snap.players) ? snap.players : [null, null, null, null]).slice(0, 4).map((sp) => {
        if (!sp) return null;
        return {
          ws: null,
          name: sp.name,
          originalName: sp.originalName || sp.name,
          avatar: sp.avatar || '',
          token: sp.token || null,
          score: sp.score || 0,
          hand: Array.isArray(sp.hand) ? sp.hand : [],
          melds: Array.isArray(sp.melds) ? sp.melds : [],
          took: !!sp.took,
          cekih: !!sp.cekih,
          deadPenalty: sp.deadPenalty || 0,
          micOn: false,
          rtcEpoch: 1,
          ready: !!sp.ready,
          isBot: !!sp.isBot,
          disconnected: !sp.isBot
        };
      });
      while (room.players.length < 4) room.players.push(null);

      room.pausedRemainingMs = snap.remainingDeadlineMs || 0;
      room.updatePaused = true;

      // Beri waktu 90 detik bagi pemain untuk auto-rejoin setelah update
      room.emptyCleanupTimer = setTimeout(() => {
        if (!room.players.some((pl) => pl && !pl.isBot && pl.ws)) {
          closeRoom(room);
        }
      }, 90000);

      // Jeda maksimal 10 detik menunggu pemain lain selesai refresh, lalu lanjut otomatis
      room.resumeAfterUpdateTimer = setTimeout(() => resumeRestoredRoom(room), 10000);
      restored++;
    }
    if (restored > 0) console.log(`Memulihkan ${restored} room aktif dari snapshot.`);
  } catch (e) {
    console.error('Gagal memulihkan snapshot room:', e && e.message ? e.message : e);
  }
}

function resumeRestoredRoom(room) {
  if (!room || !room.updatePaused) return;
  clearTimeout(room.resumeAfterUpdateTimer);
  room.resumeAfterUpdateTimer = null;
  room.updatePaused = false;
  if (room.phase === 'play') {
    room.deadline = Date.now() + Math.max(5000, Number(room.pausedRemainingMs) || (room.turnMs || TURN_MS));
    room.pausedRemainingMs = 0;
    room.log = 'Pembaruan selesai. Permainan dilanjutkan!';
    broadcast(room);
    broadcastNotice(room, 'Pembaruan selesai. Permainan dilanjutkan!');
    scheduleBotIfNeeded(room);
  } else if (room.phase === 'round_end') {
    room.log = 'Pembaruan selesai. Melanjutkan ke ronde berikutnya...';
    broadcast(room);
    room.nextRoundTimer = setTimeout(() => startRound(room), 4000);
  } else {
    broadcast(room);
  }
}

function broadcast(room) {
  scheduleSnapshotSave();
  const revealAll = room.phase === 'round_end' || room.phase === 'match_end';
  const specList = (room.spectators || []).map((s) => ({ id: s.id, name: s.name, micOn: !!s.micOn, rtcEpoch: s.rtcEpoch || 1, wantTakeover: !!s.wantTakeover }));
  const publicPlayers = buildPublicPlayersView(room, revealAll);

  room.players.forEach((p, i) => {
    if (!p || !p.ws || p.ws.readyState !== WebSocket.OPEN) return;
    const isOverflowMe = room.phase === 'play' && room.turn === i && room.step === 'overflow';
    const handView = isOverflowMe
      ? p.hand.map((_, idx) => ({ id: `HIDDEN_${idx}`, rank: -1, suit: null, hidden: true }))
      : p.hand;

    const payload = {
      t: 'state',
      code: room.code,
      phase: room.phase,
      round: room.round,
      turn: room.turn,
      step: room.step,
      lock: room.lock,
      deck: room.deck.length,
      discard: room.discard,
      deadCards: room.deadCards,
      deadline: room.deadline,
      dealRemainingMs: room.phase === 'play' && room.dealUntil ? Math.max(0, room.dealUntil - Date.now()) : 0,
      turnMs: room.turnMs,
      targetScore: room.targetScore,
      isHost: !!(p.token && p.token === room.hostToken),
      isSpectator: false,
      spectators: specList,
      log: room.log,
      me: i,
      hand: handView,
      purpleIds: room.phase === 'play' ? game.getPurpleIdsForPlayer(room, i) : [],
      cekihInfo: room.phase === 'play' ? game.getCekihSyncInfo(p, room.discard, room.deadCards, room.lock) : null,
      siap: room.phase === 'play' ? game.evaluatePlayerStatus(room, i) : { tersusun: 0, toom: false, cekih: false },
      roundSummary: room.roundSummary,
      matchWinner: room.matchWinner,
      players: publicPlayers
    };
    p.ws.send(JSON.stringify(payload));
  });

  if (room.spectators && room.spectators.length) {
    for (const sp of room.spectators) {
      if (!sp.ws || sp.ws.readyState !== WebSocket.OPEN) continue;
      try {
        sp.ws.send(JSON.stringify({
          t: 'state',
          code: room.code,
          phase: room.phase,
          round: room.round,
          turn: room.turn,
          step: 'watch',
          lock: room.lock,
          deck: room.deck.length,
          discard: room.discard,
          deadCards: room.deadCards,
          deadline: room.deadline,
          dealRemainingMs: room.phase === 'play' && room.dealUntil ? Math.max(0, room.dealUntil - Date.now()) : 0,
          turnMs: room.turnMs,
          targetScore: room.targetScore,
          isHost: false,
          isSpectator: true,
          myTakeoverQueued: !!sp.wantTakeover,
          spectators: specList,
          log: room.log,
          me: -1,
          hand: [],
          purpleIds: [],
          cekihInfo: null,
          siap: { tersusun: 0, toom: false, cekih: false },
          roundSummary: room.roundSummary,
          matchWinner: room.matchWinner,
          players: publicPlayers
        }));
      } catch {}
    }
  }
}

function broadcastNotice(room, msg) {
  const payload = JSON.stringify({ t: 'notice', msg });
  for (const pl of room.players) {
    if (pl && !pl.isBot && pl.ws && pl.ws.readyState === WebSocket.OPEN) {
      try { pl.ws.send(payload); } catch {}
    }
  }
  for (const sp of (room.spectators || [])) {
    if (sp && sp.ws && sp.ws.readyState === WebSocket.OPEN) {
      try { sp.ws.send(payload); } catch {}
    }
  }
}

function err(player, msg) {
  if (player && player.ws && player.ws.readyState === WebSocket.OPEN) {
    player.ws.send(JSON.stringify({ t: 'err', msg }));
  }
}

function startRound(room, starterIdx = 0) {
  clearRoomTimers(room);
  room.round += 1;
  room.phase = 'play';
  room.dealer = starterIdx % 4;
  room.turn = starterIdx % 4;
  room.step = 'act';
  room.lock = false;
  room.finalRoundTurn = false;
  room.roundSummary = null;
  room.matchWinner = null;
  room.lastDiscard = null;
  room.deck = game.createDeck();
  room.discard = [];
  room.deadCards = [];

  for (const pl of room.players) {
    pl.hand = [];
    pl.melds = [];
    pl.took = false;
    pl.cekih = false;
    pl.deadPenalty = 0;
  }

  for (let r = 0; r < 7; r++) {
    for (let s = 0; s < 4; s++) {
      room.players[s].hand.push(room.deck.pop());
    }
  }
  room.players[room.turn].hand.push(room.deck.pop());
  const DEAL_ANIM_MS = 3800;
  room.dealUntil = Date.now() + DEAL_ANIM_MS;
  room.deadline = room.dealUntil + (room.turnMs || TURN_MS);
  room.log = `Ronde ${room.round} dimulai! Giliran ${room.players[room.turn].name}.`;
  broadcast(room);
  broadcastPresence();
  scheduleBotIfNeeded(room);
}

function advanceTurn(room) {
  room.lock = false;
  if (room.finalRoundTurn) {
    return finishRound(room, null, 'deck_empty', null, null);
  }
  room.turn = (room.turn + 1) % 4;
  room.step = 'draw';
  room.deadline = Date.now() + (room.turnMs || TURN_MS);
  broadcast(room);
  scheduleBotIfNeeded(room);
}

function scheduleBotCekihWinIfAny(room, discardedCard, byIdx) {
  clearTimeout(room.botCekihTimer);
  if (room.phase !== 'play' || room.step === 'overflow' || !discardedCard) return;

  const i = (byIdx + 1) % 4; // Hanya pemain tepat setelah pembuang (P1->P2->P3->P4->P1)
  {
    const bot = room.players[i];
    if (!bot || !bot.isBot || !bot.cekih) return;
    const win = game.findDiscardWin(bot, discardedCard);
    if (win) {
      room.botCekihTimer = setTimeout(() => {
        if (room.phase !== 'play' || room.step === 'overflow') return;
        const dIdx = room.discard.findIndex((c) => c.id === discardedCard.id);
        if (dIdx === -1) return;
        const recheck = game.findDiscardWin(bot, room.discard[dIdx]);
        if (!recheck) return;
        room.discard.splice(dIdx, 1);
        for (const mm of recheck.melds) bot.melds.push(mm);
        bot.hand = [];
        room.turn = i;
        const tercekih = room.lastDiscard && room.lastDiscard.cardId === discardedCard.id && room.lastDiscard.byIdx !== i
          ? room.lastDiscard.byIdx
          : null;
        finishRound(room, i, 'cekih', recheck.tutupan, tercekih);
      }, 1150);
      return;
    }
  }
}

function performDiscard(room, pIdx, cardId) {
  const p = room.players[pIdx];
  if (!p || p.hand.length <= 1) {
    if (p) {
      room.log = `${p.name} tetap memegang 1 kartu terakhir di tangan.`;
      advanceTurn(room);
    }
    return;
  }
  const idx = p.hand.findIndex((c) => c.id === cardId);
  if (idx === -1) return;
  const [card] = p.hand.splice(idx, 1);
  room.discard.push(card);
  room.lastDiscard = { cardId: card.id, byIdx: pIdx };

  let cekihLostStr = '';
  if (p.cekih && !game.isCekihHandValid(p)) {
    p.cekih = false;
    cekihLostStr = ' (status CEKIH gugur)';
  }

  if (p.hand.length > 7) {
    for (let i = p.hand.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [p.hand[i], p.hand[j]] = [p.hand[j], p.hand[i]];
    }
    room.step = 'overflow';
    room.deadline = Date.now() + (room.turnMs || TURN_MS);
    room.log = `${p.name} membuang ${game.formatCard(card)}, tetapi sisa kartu > 7 (${p.hand.length} kartu)! Buang kelebihan ke Kartu Mati.`;
    broadcast(room);
    scheduleBotIfNeeded(room);
    return;
  }

  room.log = `${p.name} membuang ${game.formatCard(card)}${cekihLostStr}.`;
  advanceTurn(room);
  scheduleBotCekihWinIfAny(room, card, pIdx);
}

function performOverflowDiscard(room, pIdx, idx) {
  const p = room.players[pIdx];
  if (!p || idx < 0 || idx >= p.hand.length) return;
  const [dead] = p.hand.splice(idx, 1);
  room.deadCards.push(dead);
  const denda = game.deadCardPenalty(dead);
  p.deadPenalty = (p.deadPenalty || 0) + denda;

  if (p.hand.length > 7) {
    room.step = 'overflow';
    room.deadline = Date.now() + (room.turnMs || TURN_MS);
    room.log = `${p.name} membuang ${game.formatCard(dead)} ke Kartu Mati (-${denda}, sisa ${p.hand.length} kartu).`;
    broadcast(room);
    scheduleBotIfNeeded(room);
    return;
  }

  if (p.cekih && !game.isCekihHandValid(p)) p.cekih = false;
  room.log = `${p.name} membuang ${game.formatCard(dead)} ke Kartu Mati (-${denda}).`;
  const lastDiscard = room.discard[room.discard.length - 1] || null;
  const byIdx = room.lastDiscard ? room.lastDiscard.byIdx : null;
  advanceTurn(room);
  if (lastDiscard) scheduleBotCekihWinIfAny(room, lastDiscard, byIdx);
}

function processPendingBotTakeovers(room) {
  if (!room || !room.spectators || !room.spectators.length) return;
  const remaining = [];
  let changed = false;
  for (const sp of room.spectators) {
    if (!sp.wantTakeover) {
      remaining.push(sp);
      continue;
    }
    const botIdx = room.players.findIndex((pl) => pl && pl.isBot);
    if (botIdx === -1) {
      sp.wantTakeover = false;
      remaining.push(sp);
      try {
        if (sp.ws && sp.ws.readyState === WebSocket.OPEN) {
          sp.ws.send(JSON.stringify({ t: 'notice', msg: 'Semua kursi Bot sudah terisi pemain lain.' }));
        }
      } catch {}
      continue;
    }
    const bp = room.players[botIdx];
    bp.ws = sp.ws;
    bp.isBot = false;
    bp.disconnected = false;
    bp.rtcEpoch = nextRtcEpoch();
    bp.micOn = !!sp.micOn;
    bp.name = sp.name;
    bp.originalName = sp.name;
    bp.token = crypto.randomBytes(8).toString('hex');
    if (sp.ws) {
      sp.ws._spectateRoom = null;
      sp.ws._room = room;
      sp.ws._player = bp;
      try {
        if (sp.ws.readyState === WebSocket.OPEN) {
          sp.ws.send(JSON.stringify({ t: 'session', token: bp.token, room: room.code }));
          sp.ws.send(JSON.stringify({ t: 'notice', msg: `Ronde selesai! Kamu sekarang menggantikan kursi Bot ${botIdx + 1}.` }));
        }
      } catch {}
    }
    room.log = `${sp.name} menggantikan kursi Bot ${botIdx + 1} untuk ronde berikutnya!`;
    changed = true;
  }
  room.spectators = remaining;
  if (changed) broadcastPresence();
}

function finishRound(room, winnerIdx, mode, tutupanCard, tercekihIdx = null) {
  ensureWeeklyFreshness();
  trafficStats.roundsPlayed++;
  scheduleTrafficSave();
  clearRoomTimers(room);
  room.phase = 'round_end';
  room.deadline = 0;

  const prevScores = room.players.map((pl) => pl.score);
  let breakdown;

  if (mode === 'ngetoom' && winnerIdx !== null) {
    // Nge-toom: pemenang hanya mendapat +250 flat (tanpa poin kartu/tutupan), pemain lain 0.
    breakdown = room.players.map((pl, idx) => {
      const delta = idx === winnerIdx ? 250 : 0;
      pl.score += delta;
      return {
        name: pl.name,
        prevScore: prevScores[idx],
        meldPts: 0,
        leftoverPenalty: 0,
        deadPenalty: 0,
        tutupanBonus: idx === winnerIdx ? 250 : 0,
        tercekihPenalty: 0,
        hasSeri: true,
        delta,
        newScore: pl.score,
        overtaken: false
      };
    });
  } else {
    const tVal = (mode === 'cekih' || mode === 'biasa') ? game.tutupanValue(tutupanCard) : 0;
    breakdown = room.players.map((pl, idx) => {
      const evalRes = game.scoreHandAndTable(pl, winnerIdx === idx && !pl.took);
      const deadPen = pl.deadPenalty || 0;
      const tutupanBonus = winnerIdx === idx ? tVal : 0;
      const tercekihPenalty = (mode === 'cekih' && tercekihIdx === idx) ? tVal : 0;
      const delta = evalRes.pts - deadPen + tutupanBonus - tercekihPenalty;
      pl.score += delta;
      return {
        name: pl.name,
        prevScore: prevScores[idx],
        meldPts: evalRes.meldPts,
        leftoverPenalty: evalRes.leftoverPenalty ?? evalRes.leftoverMinus ?? 0,
        deadPenalty: deadPen,
        tutupanBonus,
        tercekihPenalty,
        hasSeri: evalRes.hasSeri,
        delta,
        newScore: pl.score,
        overtaken: false
      };
    });
  }

  if (winnerIdx !== null) {
    const prevWinScore = prevScores[winnerIdx];
    const newWinScore = room.players[winnerIdx].score;
    for (let i = 0; i < room.players.length; i++) {
      if (i === winnerIdx) continue;
      if (prevScores[i] > 0 && prevScores[i] >= prevWinScore && room.players[i].score > 0 && room.players[i].score < newWinScore) {
        room.players[i].score = 0;
        breakdown[i].newScore = 0;
        breakdown[i].overtaken = true;
      }
    }
  }

  const endCheck = game.matchEnd(room.players.map((pl) => pl.score), room.targetScore);
  const isMatchEnd = !!endCheck;
  room.players.forEach((pl, idx) => {
    if (pl && !pl.isBot) {
      recordHumanRoundResult(pl, winnerIdx === idx, mode, isMatchEnd, isMatchEnd && endCheck.champion === idx);
    }
  });
  room.roundSummary = {
    round: room.round,
    winnerIdx,
    tercekihIdx,
    mode,
    tutupanCard: tutupanCard || null,
    players: breakdown
  };

  if (winnerIdx !== null) {
    const winName = room.players[winnerIdx].name;
    const modeLabel =
      mode === 'ngetoom' ? 'NGE-TOOM (+250)'
        : mode === 'cekih' ? `CEKIH (+${game.tutupanValue(tutupanCard)})`
        : `MENUTUP (+${game.tutupanValue(tutupanCard)})`;
    const tutupStr = tutupanCard ? ` • Kartu Tutupan: ${game.formatCard(tutupanCard)}` : '';
    const tercekihStr = tercekihIdx !== null ? ` • ${room.players[tercekihIdx].name} TERCEKIH (-${game.tutupanValue(tutupanCard)})` : '';
    const d = breakdown[winnerIdx].delta;
    room.log = `${winName} memenangkan Ronde ${room.round} [${modeLabel}] (${d >= 0 ? '+' : ''}${d} poin)${tutupStr}${tercekihStr}`;
  } else {
    room.log = `Ronde ${room.round} berakhir karena Deck habis (0 kartu)! Skor dihitung.`;
  }

  broadcastPresence();
  if (endCheck) {
    trafficStats.matchesFinished++;
    scheduleTrafficSave();
    room.phase = 'match_end';
    room.matchWinner = {
      idx: endCheck.champion,
      name: room.players[endCheck.champion].name,
      score: room.players[endCheck.champion].score
    };
    room.log = `MATCH SELESAI! ${room.matchWinner.name} Juara dengan ${room.matchWinner.score} poin!`;
    processPendingBotTakeovers(room);
    broadcast(room);
    return;
  }

  processPendingBotTakeovers(room);
  broadcast(room);
  const nextStarter = winnerIdx !== null ? winnerIdx : (room.dealer + 1) % 4;
  room.nextRoundTimer = setTimeout(() => {
    if (rooms.has(room.code) && room.phase === 'round_end') {
      startRound(room, nextStarter);
    }
  }, 9500);
}

function tryBotClose(room, cur, pIdx) {
  if (cur.hand.length < 1 || cur.hand.length > 8) return false;
  const needSeri = game.needSeriToClose(cur);
  let best = null;

  for (const t of cur.hand) {
    const rem = cur.hand.filter((c) => c !== t);
    let ms = null;
    if (rem.length >= 3 && rem.length <= 7) {
      const fs = game.canFormAllMelds(rem, needSeri);
      if (fs) ms = fs.melds;
    }
    if (ms && (!best || game.tutupanValue(t) > game.tutupanValue(best.tutupan))) {
      best = { tutupan: t, melds: ms };
    }
  }

  if (!best && cur.cekih && cur.hand.length >= 3 && cur.hand.length <= 7) {
    const fs = game.canFormAllMelds(cur.hand, needSeri);
    if (fs) best = { tutupan: cur.hand[cur.hand.length - 1], melds: fs.melds };
  }

  if (!best) return false;
  const isNgetoom = !cur.took && cur.melds.length === 0;
  for (const rm of best.melds) cur.melds.push(rm);
  cur.hand = [];
  finishRound(room, pIdx, isNgetoom ? 'ngetoom' : 'biasa', best.tutupan, null);
  return true;
}

function scheduleBotIfNeeded(room) {
  clearTimeout(room.botTimer);
  if (_shuttingDown || room.updatePaused) return;
  if (room.phase !== 'play') return;
  const cur = room.players[room.turn];
  if (!cur || !cur.isBot) return;

  const waitDeal = room.dealUntil ? Math.max(0, room.dealUntil - Date.now()) : 0;
  const thinkMs = room.step === 'draw'
    ? 1150 + Math.floor(Math.random() * 450)
    : (room.step === 'overflow' ? 1100 : 1250 + Math.floor(Math.random() * 450));
  const botDelay = waitDeal > 0 ? waitDeal + 700 : thinkMs;
  room.botTimer = setTimeout(() => {
    try {
    if (room.phase !== 'play' || room.players[room.turn] !== cur) return;
    if (room.dealUntil && Date.now() < room.dealUntil) { scheduleBotIfNeeded(room); return; }

    if (room.step === 'overflow') {
      performOverflowDiscard(room, room.turn, 0);
      return;
    }

    if (room.step === 'draw') {
      let takePlan = game.findBotTake(cur.hand, room.discard, game.hasSeri(cur));
      if (takePlan) {
        const usedSet = new Set(takePlan.usedHandIds);
        const postHand = cur.hand.filter((c) => !usedSet.has(c.id)).concat(takePlan.res.leftoverAbove);
        if (postHand.length < 2) {
          // Hanya boleh ambil jika langsung bisa menutup (sisa 1+ kartu dengan 0 sisa selain tutupan)
          const canCloseNow = postHand.length >= 1 && postHand.some((t) => {
            const rem = postHand.filter((c) => c !== t);
            return rem.length >= 3 && rem.length <= 7 && game.canFormAllMelds(rem, !(game.hasSeri(cur) || takePlan.isSeri));
          });
          if (!canCloseNow) takePlan = null;
        }
      }
      if (takePlan) {
        const preview = room.discard.slice(room.discard.length - takePlan.depth);
        const target = preview[0];
        room.discard.splice(room.discard.length - takePlan.depth);
        const usedIds = new Set(takePlan.usedHandIds);
        cur.hand = cur.hand.filter((c) => !usedIds.has(c.id));
        cur.hand.push(...takePlan.res.leftoverAbove);
        cur.melds.push(takePlan.res.meld);
        cur.took = true;
        room.lastDiscard = null;
        room.lock = true;
        room.step = 'act';
        room.log = `${cur.name} mengambil ${game.formatCard(target)} dari buangan dan menurunkan kombinasi.`;
      } else {
        if (room.deck.length === 0) {
          return finishRound(room, null, 'deck_empty', null, null);
        }
        const drawn = room.deck.pop();
        cur.hand.push(drawn);
        if (room.deck.length === 0) room.finalRoundTurn = true;
        room.lastDiscard = null;
        room.step = 'act';
        room.log = `${cur.name} menarik kartu dari Deck.`;
      }

      broadcast(room);
      scheduleBotIfNeeded(room);
      return;
    }

    if (room.step === 'act') {
      if (tryBotClose(room, cur, room.turn)) return;

      const melds = game.findBestMelds(cur.hand);
      const valid = melds.find((m) => m.isSeri || game.hasSeri(cur));
      if (valid && cur.hand.length - valid.cards.length >= 2) {
        const usedIds = new Set(valid.cards.map((c) => c.id));
        cur.hand = cur.hand.filter((c) => !usedIds.has(c.id));
        cur.melds.push(valid.cards);
        room.log = `${cur.name} menurunkan kombinasi di meja.`;
        broadcast(room);
        scheduleBotIfNeeded(room);
        return;
      }



      if (tryBotClose(room, cur, room.turn)) return;

      if (!cur.cekih) {
        const plans = game.findCekihPlans(cur, false);
        if (plans.length > 0) {
          const plan = plans[0];
          if (plan.discardCard) {
            const di = cur.hand.findIndex((c) => c.id === plan.discardCard.id);
            if (di !== -1) cur.hand.splice(di, 1);
            room.discard.push(plan.discardCard);
            room.lastDiscard = { cardId: plan.discardCard.id, byIdx: room.turn };
          }
          cur.cekih = true;
          room.log = plan.discardCard
            ? `${cur.name} membuang ${game.formatCard(plan.discardCard)} dan menyatakan CEKIH!`
            : `${cur.name} menyatakan CEKIH!`;
          const botIdx = room.turn;
          advanceTurn(room);
          if (plan.discardCard) scheduleBotCekihWinIfAny(room, plan.discardCard, botIdx);
          return;
        }
      }

      if (cur.hand.length > 0 && cur.hand.every((c) => c.rank === 0)) {
        room.log = `${cur.name} melewati giliran (hanya tersisa Joker).`;
        advanceTurn(room);
        return;
      }

      const discardCard = game.bestBotDiscard(cur.hand);
      if (discardCard) {
        performDiscard(room, room.turn, discardCard.id);
      } else {
        advanceTurn(room);
      }
    }
    } catch (err) {
      console.error('botTimer error:', err);
      if (room.phase === 'play' && room.players[room.turn] === cur) {
        if (room.step === 'draw') {
          if (room.deck.length === 0) {
            finishRound(room, null, 'deck_empty', null, null);
            return;
          }
          cur.hand.push(room.deck.pop());
          if (room.deck.length === 0) room.finalRoundTurn = true;
          room.step = 'act';
        }
        const fb = game.bestBotDiscard(cur.hand);
        if (fb) performDiscard(room, room.turn, fb.id);
        else advanceTurn(room);
      }
    }
  }, botDelay);
}

function detachSocketFromRoom(ws, reason = 'disconnect') {
  if (ws._spectateRoom) {
    const sRoom = ws._spectateRoom;
    ws._spectateRoom = null;
    if (sRoom.spectators) {
      const si = sRoom.spectators.findIndex((s) => s.ws === ws || s.id === ws._clientId);
      if (si !== -1) {
        sRoom.spectators.splice(si, 1);
        broadcast(sRoom);
      }
    }
  }
  const room = ws._room;
  const p = ws._player;
  ws._room = null;
  ws._player = null;
  if (!room || !p) return;
  const idx = room.players.indexOf(p);
  if (idx === -1) return;

  const origName = p.originalName || p.name;
  if (room.phase === 'lobby') {
    if (reason === 'leave') {
      clearTimeout(p.lobbyDisconnectTimer);
      room.players[idx] = null;
      if (!room.players.some((pl) => pl && !pl.isBot)) {
        closeRoom(room);
      } else {
        if (p.token && p.token === room.hostToken) {
          const nextHuman = room.players.find((pl) => pl && !pl.isBot && pl.token);
          room.hostToken = nextHuman ? nextHuman.token : null;
        }
        const msg = `${origName} keluar dari meja.`;
        room.log = msg;
        broadcast(room);
        broadcastNotice(room, msg);
      }
    } else {
      // Grace period 45 detik di lobby agar player yang putus sebentar bisa rejoin
      p.ws = null;
      p.micOn = false;
      p.disconnected = true;
      clearTimeout(p.lobbyDisconnectTimer);
      p.lobbyDisconnectTimer = setTimeout(() => {
        const curIdx = room.players.indexOf(p);
        if (curIdx !== -1 && !p.ws) {
          room.players[curIdx] = null;
          if (!room.players.some((pl) => pl && !pl.isBot)) {
            closeRoom(room);
          } else {
            if (p.token && p.token === room.hostToken) {
              const nextHuman = room.players.find((pl) => pl && !pl.isBot && pl.token);
              room.hostToken = nextHuman ? nextHuman.token : null;
            }
            const msg = `${origName} terputus terlalu lama dan keluar dari meja.`;
            room.log = msg;
            broadcast(room);
            broadcastPresence();
          }
        }
      }, 45000);
      if (!room.players.some((pl) => pl && !pl.isBot && pl.ws)) {
        clearTimeout(room.emptyCleanupTimer);
        room.emptyCleanupTimer = setTimeout(() => {
          if (!room.players.some((pl) => pl && !pl.isBot && pl.ws)) {
            closeRoom(room);
          }
        }, 45000);
      }
      broadcast(room);
    }
  } else {
    p.ws = null;
    p.micOn = false;
    p.isBot = true;
    p.name = `Bot ${origName}`.slice(0, 12);
    if (!room.players.some((pl) => pl && !pl.isBot)) {
      if (reason === 'leave') {
        closeRoom(room);
      } else {
        // Grace period 60 detik saat semua pemain manusia terputus agar masih bisa reconnect
        clearTimeout(room.emptyCleanupTimer);
        room.emptyCleanupTimer = setTimeout(() => {
          if (!room.players.some((pl) => pl && !pl.isBot && pl.ws)) {
            closeRoom(room);
          }
        }, 60000);
      }
    } else {
      const msg = reason === 'leave'
        ? `${origName} keluar dari meja — digantikan oleh ${p.name}.`
        : `${origName} terputus — ${p.name} menggantikan sementara.`;
      room.log = msg;
      broadcast(room);
      broadcastNotice(room, msg);
      scheduleBotIfNeeded(room);
    }
  }
}

function handleMessage(ws, raw) {
  let m;
  try {
    m = JSON.parse(raw);
  } catch {
    return;
  }
  if (!m || typeof m !== 'object') return;
  if (m.t === 'ping') { try { if (ws.readyState === WebSocket.OPEN) ws.send('{"t":"pong"}'); } catch {} return; }
  if (m.t === 'admin_update') {
    const nm = String(m.name || '').trim();
    const pin = String(m.pin || '').trim();
    if (nm !== 'AdminYGY' || pin !== ADMIN_PIN) {
      try { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: 'err', msg: 'PIN Admin salah!' })); } catch {}
      return;
    }
    const now = Date.now();
    for (const room of rooms.values()) {
      clearRoomTimers(room);
      if (room.phase === 'play' && room.deadline) {
        room.pausedRemainingMs = Math.max(5000, room.deadline - now);
      }
      room.updatePaused = true;
    }
    saveRoomsSnapshot();
    const payload = JSON.stringify({ t: 'update_countdown', seconds: 10, msg: 'Pembaruan sedang berlangsung' });
    let count = 0;
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        count++;
        try { client.send(payload); } catch {}
      }
    }
    try {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ t: 'notice', msg: `Jeda & hitung mundur 10 detik dikirim ke ${count} pemain. Silakan upload update sekarang!` }));
      }
    } catch {}
    return;
  }
  if (m.t === 'admin_get_stats' || m.t === 'admin_reset_traffic' || m.t === 'admin_reset_leaderboard') {
    const nm = String(m.name || '').trim();
    const pin = String(m.pin || '').trim();
    if (nm !== 'AdminYGY' || pin !== ADMIN_PIN) {
      try { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: 'err', msg: 'PIN Admin salah!' })); } catch {}
      return;
    }
    if (m.t === 'admin_reset_traffic') {
      trafficStats = {
        weekKey: getWeekKeyWIB(),
        uniqueIds: [],
        totalVisits: 0,
        roomsCreated: 0,
        roundsPlayed: 0,
        matchesFinished: 0,
        peakConcurrent: 0
      };
      saveTrafficStats();
      try { ws.send(JSON.stringify({ t: 'notice', msg: 'Statistik trafik mingguan berhasil di-reset!' })); } catch {}
    } else if (m.t === 'admin_reset_leaderboard') {
      leaderboardWeekKey = getWeekKeyWIB();
      leaderboard.clear();
      saveLeaderboard();
      broadcastPresence();
      try { ws.send(JSON.stringify({ t: 'notice', msg: 'Top Pemain berhasil di-reset!' })); } catch {}
    }
    try {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ t: 'admin_stats', resetType: m.t, stats: buildAdminStatsPayload() }));
      }
    } catch {}
    return;
  }
  const PAUSABLE_ACTIONS = new Set(['draw', 'take', 'meld', 'discard', 'overflow_discard', 'close', 'ready', 'fill_bots', 'kick_bot', 'pick_seat', 'rematch']);
  if (_shuttingDown && PAUSABLE_ACTIONS.has(m.t)) {
    try { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: 'err', msg: 'Permainan dijeda sementara karena pembaruan sedang berlangsung.' })); } catch {}
    return;
  }
  if (ws._room && ws._room.updatePaused && PAUSABLE_ACTIONS.has(m.t)) {
    try { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: 'notice', msg: 'Permainan dijeda sebentar menunggu pemain selesai memuat ulang...' })); } catch {}
    return;
  }

  const sanitizeStats = (st) => (st && typeof st === 'object') ? {
    roundsPlayed: Math.max(0, Number(st.roundsPlayed) || 0),
    wins: Math.max(0, Number(st.wins) || 0),
    cekih: Math.max(0, Number(st.cekih) || 0),
    ngetoom: Math.max(0, Number(st.ngetoom) || 0),
    bestScore: Number(st.bestScore) || 0
  } : null;

  if (m.t === 'presence_hello') {
    ensureWeeklyFreshness();
    if (!ws._countedTraffic) {
      ws._countedTraffic = true;
      trafficStats.totalVisits++;
      if (ws._clientId && !trafficStats.uniqueIds.includes(ws._clientId) && trafficStats.uniqueIds.length < 5000) {
        trafficStats.uniqueIds.push(ws._clientId);
      }
      let curOnline = 0;
      for (const c of wss.clients) if (c.readyState === WebSocket.OPEN) curOnline++;
      if (curOnline > trafficStats.peakConcurrent) trafficStats.peakConcurrent = curOnline;
      scheduleTrafficSave();
    }
    const cleanName = String(m.name || '').trim().replace(/[\r\n\t]/g, '').slice(0, 14);
    const cleanDev = String(m.device || 'Perangkat').trim().replace(/[\r\n\t]/g, '').slice(0, 32) || 'Perangkat';
    const cleanAvatar = sanitizeAvatar(m.avatar);
    const cleanStats = sanitizeStats(m.stats);
    ws._presence = { id: ws._clientId, name: cleanName, device: cleanDev, avatar: cleanAvatar, stats: cleanStats };
    if (cleanName) upsertProfile(cleanName, m.avatar !== undefined ? cleanAvatar : undefined, cleanStats);
    broadcastPresence();
    return;
  }

  if (m.t === 'sync_profile') {
    const cleanName = String(m.name || (ws._presence && ws._presence.name) || '').trim().replace(/[\r\n\t]/g, '').slice(0, 14);
    const cleanAvatar = sanitizeAvatar(m.avatar);
    const cleanStats = sanitizeStats(m.stats);
    if (ws._presence) {
      if (cleanName) ws._presence.name = cleanName;
      if (m.avatar !== undefined) ws._presence.avatar = cleanAvatar;
      if (cleanStats) ws._presence.stats = cleanStats;
    }
    if (cleanName) upsertProfile(cleanName, m.avatar !== undefined ? cleanAvatar : undefined, cleanStats);
    if (ws._player && !ws._player.isBot && m.avatar !== undefined) {
      ws._player.avatar = cleanAvatar;
      if (ws._room) broadcast(ws._room);
    }
    broadcastPresence();
    return;
  }

  if (m.t === 'invite_player') {
    const room = ws._room;
    const p = ws._player;
    if (!room || !p) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Masuk atau buat meja terlebih dahulu untuk mengundang pemain.' }));
      return;
    }
    if (room.phase !== 'lobby') {
      return err(p, 'Undangan hanya bisa dikirim saat meja masih menunggu pemain.');
    }
    if (room.players.filter(Boolean).length >= 4) {
      return err(p, 'Meja sudah penuh (4/4).');
    }
    const targetId = String(m.targetId || '');
    let targetWs = null;
    for (const c of wss.clients) {
      if (c.readyState === WebSocket.OPEN && c._clientId === targetId) {
        targetWs = c;
        break;
      }
    }
    if (!targetWs) {
      return err(p, 'Pemain tersebut sudah offline.');
    }
    if (targetWs._room === room) {
      return err(p, 'Pemain tersebut sudah berada di meja ini.');
    }
    const senderPres = ws._presence || {};
    const fromLabel = p.name || senderPres.device || 'Pemain';
    try {
      targetWs.send(JSON.stringify({
        t: 'invite_received',
        fromName: fromLabel,
        fromDevice: senderPres.device || '',
        roomCode: room.code,
        targetScore: room.targetScore || 400,
        turnSec: Math.round((room.turnMs || TURN_MS) / 1000)
      }));
      const targetPres = targetWs._presence || {};
      const targetLabel = (targetWs._player && targetWs._player.name) || targetPres.name || targetPres.device || 'Pemain';
      ws.send(JSON.stringify({ t: 'notice', msg: `Undangan meja #${room.code} dikirim ke ${targetLabel}!` }));
    } catch {
      err(p, 'Gagal mengirim undangan.');
    }
    return;
  }

  if (m.t === 'join') {
    if (ws._room || ws._spectateRoom) detachSocketFromRoom(ws, 'leave');

    const mode = m.mode === 'join' ? 'join' : 'create';
    const cleanRoom = String(m.room || '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 8);

    let roomCode = '';
    if (m.bots) {
      roomCode = 'SOLO_' + crypto.randomBytes(3).toString('hex').toUpperCase();
    } else if (mode === 'join') {
      if (!cleanRoom) {
        ws.send(JSON.stringify({ t: 'err', msg: 'Masukkan kode room terlebih dahulu.' }));
        return;
      }
      if (!rooms.has(cleanRoom)) {
        ws.send(JSON.stringify({ t: 'err', msg: `Room "${cleanRoom}" tidak ditemukan. Periksa kembali kode room.` }));
        return;
      }
      roomCode = cleanRoom;
    } else {
      if (cleanRoom) {
        if (rooms.has(cleanRoom)) {
          ws.send(JSON.stringify({ t: 'err', msg: `Kode room "${cleanRoom}" sudah dipakai. Klik JOIN untuk masuk atau kosongkan untuk buat kode baru.` }));
          return;
        }
        roomCode = cleanRoom;
      } else {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        do {
          let gen = '';
          for (let i = 0; i < 6; i++) gen += chars[Math.floor(Math.random() * chars.length)];
          roomCode = gen;
        } while (rooms.has(roomCode));
      }
    }

    const isNewRoom = !rooms.has(roomCode);
    const room = isNewRoom ? createRoom(roomCode, m.targetScore, m.turnSec) : rooms.get(roomCode);

    const emptyIdx = room.players.findIndex((pl) => !pl);
    if (room.phase !== 'lobby' || emptyIdx === -1) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Meja penuh atau permainan sudah dimulai.' }));
      return;
    }

    const curCount = room.players.filter(Boolean).length;
    const name = String(m.name || '').trim().slice(0, 12) || `Pemain ${emptyIdx + 1}`;
    const av = sanitizeAvatar(m.avatar || (ws._presence && ws._presence.avatar) || '');
    const player = createPlayer(ws, name, false, av);
    if (!room.hostToken) room.hostToken = player.token;
    room.players[emptyIdx] = player;
    ws._room = room;
    ws._player = player;
    broadcastPresence();

    ws.send(JSON.stringify({ t: 'session', token: player.token, room: room.code }));

    if (m.bots) {
      for (let i = 0; i < 4; i++) {
        if (!room.players[i]) room.players[i] = createPlayer(null, `Bot ${i}`, true);
      }
      startRound(room, 0);
    } else if (curCount + 1 === 4) {
      room.log = `${name} bergabung di P${emptyIdx + 1} (4/4). Klik SIAP untuk memulai ronde!`;
      broadcast(room);
      broadcastNotice(room, `${name} bergabung! Menunggu semua pemain klik SIAP.`);
    } else {
      room.log = `${name} bergabung di kursi P${emptyIdx + 1} (${curCount + 1}/4).`;
      broadcast(room);
    }
    return;
  }

  if (m.t === 'rejoin') {
    const code = String(m.room || '').toUpperCase().replace(/[^A-Z0-9_]/g, '').slice(0, 16);
    const token = String(m.token || '');
    const room = rooms.get(code);
    if (!room || !token) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Sesi meja tidak ditemukan atau sudah berakhir.' }));
      return;
    }
    const target = room.players.find((pl) => pl && pl.token && pl.token === token);
    if (!target) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Token sesi tidak valid.' }));
      return;
    }
    if (ws._room && ws._room !== room) detachSocketFromRoom(ws);
    if (target.ws && target.ws !== ws && target.ws.readyState === WebSocket.OPEN) {
      try { target.ws.close(); } catch {}
    }
    clearTimeout(room.emptyCleanupTimer);
    room.emptyCleanupTimer = null;
    clearTimeout(target.lobbyDisconnectTimer);
    target.ws = ws;
    target.isBot = false;
    target.disconnected = false;
    target.rtcEpoch = (target.rtcEpoch || 1) + 1;
    target.name = target.originalName;
    ws._room = room;
    ws._player = target;
    broadcastPresence();
    try { ws.send(JSON.stringify({ t: 'session', token: target.token, room: room.code })); } catch {}
    room.log = `${target.name} kembali terhubung ke meja.`;
    broadcast(room);
    broadcastNotice(room, room.log);
    if (room.updatePaused) {
      const allHumansBack = !room.players.some((pl) => pl && !pl.isBot && !pl.ws);
      if (allHumansBack) resumeRestoredRoom(room);
    } else if (room.phase === 'play') {
      scheduleBotIfNeeded(room);
    }
    return;
  }

  if (m.t === 'spectate') {
    if (ws._room || ws._spectateRoom) detachSocketFromRoom(ws);
    const cleanCode = String(m.room || '').toUpperCase().replace(/[^A-Z0-9_]/g, '').slice(0, 16);
    const room = rooms.get(cleanCode);
    if (!room) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Meja tidak ditemukan.' }));
      return;
    }
    const presName = (ws._presence && ws._presence.name) || (ws._presence && ws._presence.device) || 'Penonton';
    const name = String(m.name || presName).trim().slice(0, 14) || 'Penonton';
    if (!room.spectators) room.spectators = [];
    room.spectators = room.spectators.filter((s) => s.id !== ws._clientId);
    room.spectators.push({ id: ws._clientId, ws, name, micOn: false, rtcEpoch: nextRtcEpoch(), wantTakeover: false });
    ws._spectateRoom = room;
    broadcast(room);
    broadcastNotice(room, `${name} masuk sebagai penonton.`);
    broadcastPresence();
    return;
  }

  if (m.t === 'takeover_bot') {
    const cleanCode = String(m.room || '').toUpperCase().replace(/[^A-Z0-9_]/g, '').slice(0, 16);
    const room = ws._spectateRoom || rooms.get(cleanCode);
    if (!room) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Meja tidak ditemukan.' }));
      return;
    }
    const botIdx = room.players.findIndex((pl) => pl && pl.isBot);
    if (botIdx === -1) {
      ws.send(JSON.stringify({ t: 'err', msg: 'Semua kursi sudah diisi pemain manusia.' }));
      return;
    }

    const presName = (ws._presence && ws._presence.name) || (ws._presence && ws._presence.device) || '';
    const name = String(m.name || presName || '').trim().slice(0, 12) || `Pemain ${botIdx + 1}`;

    // Jika ronde sedang berlangsung, antrekan takeover untuk akhir ronde (tidak memotong di tengah ronde)
    if (room.phase === 'play') {
      if (!room.spectators) room.spectators = [];
      let sp = room.spectators.find((s) => s.ws === ws);
      if (!sp) {
        if (ws._room || ws._spectateRoom) detachSocketFromRoom(ws);
        sp = { id: ws._clientId, ws, name, micOn: false, rtcEpoch: nextRtcEpoch(), wantTakeover: !m.cancel };
        room.spectators.push(sp);
        ws._spectateRoom = room;
      } else {
        sp.wantTakeover = m.cancel ? false : !m.cancel;
        if (name) sp.name = name;
      }
      const msgTxt = sp.wantTakeover
        ? 'Antrean ganti Bot aktif — kamu akan masuk otomatis setelah ronde ini selesai!'
        : 'Antrean ganti kursi Bot dibatalkan.';
      try { ws.send(JSON.stringify({ t: 'notice', msg: msgTxt })); } catch {}
      broadcast(room);
      broadcastPresence();
      return;
    }

    // Di luar fase play (lobby / round_end / match_end), langsung ambil alih kursi Bot
    const prevSpec = ws._spectateRoom && (ws._spectateRoom.spectators || []).find((s) => s.ws === ws);
    const prevMicOn = prevSpec ? !!prevSpec.micOn : false;
    if (ws._room || ws._spectateRoom) detachSocketFromRoom(ws);
    const bp = room.players[botIdx];
    bp.ws = ws;
    bp.isBot = false;
    bp.disconnected = false;
    bp.micOn = prevMicOn;
    bp.rtcEpoch = nextRtcEpoch();
    bp.avatar = sanitizeAvatar(m.avatar || (ws._presence && ws._presence.avatar) || '');
    bp.name = name;
    bp.originalName = name;
    bp.token = crypto.randomBytes(8).toString('hex');
    ws._room = room;
    ws._player = bp;
    try { ws.send(JSON.stringify({ t: 'session', token: bp.token, room: room.code })); } catch {}
    room.log = `${name} menggantikan kursi Bot ${botIdx + 1}!`;
    broadcast(room);
    broadcastNotice(room, room.log);
    broadcastPresence();
    return;
  }

  if (m.t === 'leave') {
    detachSocketFromRoom(ws, 'leave');
    broadcastPresence();
    return;
  }

  if (m.t === 'mic_state') {
    if (ws._spectateRoom) {
      const sp = (ws._spectateRoom.spectators || []).find((s) => s.ws === ws);
      if (sp) {
        sp.micOn = !!m.on;
        broadcast(ws._spectateRoom);
      }
      return;
    }
    if (ws._room && ws._player) {
      ws._player.micOn = !!m.on;
      broadcast(ws._room);
    }
    return;
  }

  if (m.t === 'rtc_signal') {
    const r = ws._room || ws._spectateRoom;
    if (!r) return;
    const fromKey = ws._spectateRoom
      ? `s_${ws._clientId}`
      : (ws._player ? `p_${r.players.indexOf(ws._player)}` : null);
    if (!fromKey || fromKey === 'p_-1') return;

    const targetStr = String(m.target || '');
    let targetWs = null;
    if (targetStr.startsWith('p_')) {
      const idx = Number(targetStr.slice(2));
      const pl = r.players[idx];
      if (pl && !pl.isBot && pl.ws && pl.ws.readyState === WebSocket.OPEN) targetWs = pl.ws;
    } else if (targetStr.startsWith('s_')) {
      const sid = targetStr.slice(2);
      const sp = (r.spectators || []).find((s) => s.id === sid);
      if (sp && sp.ws && sp.ws.readyState === WebSocket.OPEN) targetWs = sp.ws;
    } else if (/^\d+$/.test(targetStr)) {
      const idx = Number(targetStr);
      const pl = r.players[idx];
      if (pl && !pl.isBot && pl.ws && pl.ws.readyState === WebSocket.OPEN) targetWs = pl.ws;
    }
    if (!targetWs || targetWs === ws) return;
    targetWs.send(JSON.stringify({ t: 'rtc_signal', from: fromKey, data: m.data }));
    return;
  }

  const room = ws._room;
  const p = ws._player;
  if (!room || !p) return;
  const pIdx = room.players.indexOf(p);
  if (pIdx === -1) return;

  if (m.t === 'room_settings') {
    if (room.phase !== 'lobby') return;
    if (!p.token || p.token !== room.hostToken) {
      return err(p, 'Hanya Host pembuat meja yang dapat mengubah pengaturan.');
    }
    const cfg = sanitizeRoomSettings(m.targetScore ?? room.targetScore, m.turnSec ?? (room.turnMs / 1000));
    room.targetScore = cfg.targetScore;
    room.turnMs = cfg.turnMs;
    room.log = `Host mengatur meja: Target ${room.targetScore} poin • Timer ${room.turnMs / 1000} dtk.`;
    broadcast(room);
    return;
  }

  if (m.t === 'pick_seat') {
    if (room.phase !== 'lobby') return;
    const targetSeat = Number(m.seat);
    if (!Number.isInteger(targetSeat) || targetSeat < 0 || targetSeat > 3) return;
    if (targetSeat === pIdx) return;
    const target = room.players[targetSeat];
    if (target && !target.isBot) {
      return err(p, `Kursi P${targetSeat + 1} sudah ditempati ${target.name}.`);
    }
    room.players[targetSeat] = p;
    room.players[pIdx] = target || null;
    p.rtcEpoch = (p.rtcEpoch || 1) + 1;
    if (target) target.rtcEpoch = (target.rtcEpoch || 1) + 1;
    room.log = target && target.isBot
      ? `${p.name} bertukar kursi dengan ${target.name} ke P${targetSeat + 1}.`
      : `${p.name} pindah ke kursi P${targetSeat + 1}.`;
    broadcast(room);
    broadcastPresence();
    return;
  }

  if (m.t === 'ready') {
    if (room.phase !== 'lobby') return;
    p.ready = typeof m.ready === 'boolean' ? m.ready : !p.ready;
    if (room.players.length === 4 && room.players.every((pl) => pl && pl.ready)) {
      startRound(room, 0);
    } else {
      const readyCount = room.players.filter((pl) => pl && pl.ready).length;
      room.log = `${p.name} ${p.ready ? 'SIAP bermain' : 'membatalkan siap'} (${readyCount}/4 siap).`;
      broadcast(room);
    }
    return;
  }

  if (m.t === 'fill') {
    if (room.phase !== 'lobby') return;
    if (!p.token || p.token !== room.hostToken) {
      return err(p, 'Hanya Room Master yang dapat mengisi kursi dengan Bot.');
    }
    if (!room.players.some((pl) => !pl)) return;
    for (let i = 0; i < 4; i++) {
      if (!room.players[i]) {
        let botNum = i || 1;
        while (room.players.some((pl) => pl && pl.name === `Bot ${botNum}`)) botNum++;
        room.players[i] = createPlayer(null, `Bot ${botNum}`, true);
      }
    }
    const readyCount = room.players.filter((pl) => pl && pl.ready).length;
    room.log = `Kursi kosong diisi Bot oleh Room Master (${readyCount}/4 siap). Klik Konfirmasi Siap untuk mulai.`;
    broadcast(room);
    broadcastPresence();
    return;
  }

  if (m.t === 'kick_bot') {
    if (room.phase !== 'lobby') return;
    if (!p.token || p.token !== room.hostToken) {
      return err(p, 'Hanya Room Master yang dapat mengeluarkan Bot.');
    }
    const seatIdx = Number(m.seat);
    if (!Number.isInteger(seatIdx) || seatIdx < 0 || seatIdx >= 4) return;
    const target = room.players[seatIdx];
    if (!target || !target.isBot) {
      return err(p, 'Hanya kursi Bot yang dapat dikeluarkan.');
    }
    room.players[seatIdx] = null;
    room.log = `${target.name} dikeluarkan dari kursi P${seatIdx + 1} oleh Room Master.`;
    broadcast(room);
    broadcastPresence();
    return;
  }

  if (m.t === 'rematch') {
    if (room.phase !== 'match_end') return;
    room.round = 0;
    for (const pl of room.players) if (pl) pl.score = 0;
    startRound(room, 0);
    return;
  }

  if (room.phase !== 'play') return;

  if (room.phase === 'play' && room.dealUntil && Date.now() < room.dealUntil && ['cekih_win', 'draw', 'take', 'meld', 'extend', 'discard', 'overflow_discard', 'ngetoom', 'cekih', 'pass_joker'].includes(m.t)) {
    return sendErr(ws, 'Tunggu pembagian kartu selesai...');
  }

  if (m.t === 'cekih_win') {
    if (room.step === 'overflow') return err(p, 'Tunggu pembuangan kartu kelebihan selesai.');
    if (!p.cekih) return err(p, 'Kamu belum berstatus CEKIH.');
    const purples = game.getPurpleIdsForPlayer(room, pIdx);
    if (!purples.length) return err(p, 'Tidak ada kartu buangan ungu yang cocok untuk menutup.');
    const targetId = typeof m.cardId === 'string' && purples.includes(m.cardId) ? m.cardId : purples[0];
    const dIdx = room.discard.findIndex((c) => c.id === targetId);
    if (dIdx === -1) return err(p, 'Kartu tersebut sudah tidak ada di buangan.');
    const win = game.findDiscardWin(p, room.discard[dIdx]);
    if (!win) return err(p, 'Kartu buangan tersebut tidak bisa dipakai untuk menutup.');
    room.discard.splice(dIdx, 1);
    for (const mm of win.melds) p.melds.push(mm);
    p.hand = [];
    room.turn = pIdx;
    const tercekih = room.lastDiscard && room.lastDiscard.cardId === targetId && room.lastDiscard.byIdx !== pIdx
      ? room.lastDiscard.byIdx
      : null;
    return finishRound(room, pIdx, 'cekih', win.tutupan, tercekih);
  }

  if (room.turn !== pIdx) {
    return err(p, 'Bukan giliranmu.');
  }

  if (m.t === 'draw') {
    if (room.step !== 'draw') return err(p, 'Kamu sudah menarik kartu di giliran ini.');
    if (room.deck.length === 0) return err(p, 'Deck sudah habis.');
    const drawn = room.deck.pop();
    p.hand.push(drawn);
    if (room.deck.length === 0) room.finalRoundTurn = true;
    room.lastDiscard = null;
    room.step = 'act';
    room.deadline = Date.now() + (room.turnMs || TURN_MS);
    room.log = `${p.name} menarik kartu dari Deck.`;
    broadcast(room);
    return;
  }

  if (m.t === 'take') {
    if (room.step !== 'draw') return err(p, 'Kamu hanya bisa mengambil buangan di awal giliran.');
    const depth = Number(m.depth);
    if (!Number.isInteger(depth) || depth < 1 || depth > 7 || depth > room.discard.length) {
      return err(p, 'Pilihan kartu buangan tidak valid (maksimal 7 kartu terakhir).');
    }
    const reqIds = Array.isArray(m.ids) ? [...new Set(m.ids.filter((x) => typeof x === 'string'))] : [];
    if (!reqIds.length) {
      return err(p, 'Pilih minimal 1 kartu dari tangan yang cocok dengan kartu buangan.');
    }
    const hand = reqIds.map((id) => p.hand.find((c) => c.id === id));
    if (hand.some((c) => !c)) {
      return err(p, 'Kartu tangan tidak ditemukan.');
    }
    if (!game.validHandForDiscardTake(hand)) {
      return err(p, 'Mengambil kartu buangan minimal harus memakai 2 kartu biasa dari tangan.');
    }

    const previewTaken = room.discard.slice(room.discard.length - depth);
    const target = previewTaken[0];
    const aboveDiscard = previewTaken.slice(1);

    const resolved = game.resolveTakeMeld(target, hand, aboveDiscard, game.hasSeri(p), m.discardIds);
    if (!resolved) {
      return err(p, 'Kartu buangan tersebut tidak membentuk kombinasi sah (Seri/Tris) dengan kartu yang kamu pilih.');
    }

    const usedHandSet = new Set(reqIds);
    const postTakeHand = p.hand.filter((c) => !usedHandSet.has(c.id)).concat(resolved.leftoverAbove);
    let bestClose = null;
    if (m.closeAfter && postTakeHand.length >= 1 && postTakeHand.length <= 8) {
      const needSeri = !(game.hasSeri(p) || resolved.isSeri);
      for (const t of postTakeHand) {
        const rem = postTakeHand.filter((c) => c !== t);
        let ms = null;
        if (rem.length === 0) {
          if (!needSeri) ms = [];
        } else if (rem.length <= 7) {
          const fs = game.canFormAllMelds(rem, needSeri);
          if (fs) ms = fs.melds;
        }
        if (ms && (!bestClose || game.tutupanValue(t) > game.tutupanValue(bestClose.tutupan))) {
          bestClose = { tutupan: t, melds: ms };
        }
      }
    }
    if (!bestClose && postTakeHand.length < 2) {
      return err(p, 'Sisakan minimal 2 kartu di tangan setelah mengambil buangan (1 untuk dibuang, 1 tetap di tangan), kecuali langsung Tutup.');
    }

    room.discard.splice(room.discard.length - depth);
    p.hand = postTakeHand;
    p.melds.push(resolved.meld);
    p.took = true;
    room.lastDiscard = null;

    if (bestClose) {
      for (const rm of bestClose.melds) p.melds.push(rm);
      p.hand = [];
      return finishRound(room, pIdx, 'biasa', bestClose.tutupan, null);
    }

    room.lock = true;
    room.step = 'act';
    room.deadline = Date.now() + (room.turnMs || TURN_MS);
    let cekihLostStr = '';
    if (p.cekih && !game.isCekihHandValid(p)) {
      p.cekih = false;
      cekihLostStr = ' (status CEKIH gugur)';
    }
    room.log = `${p.name} mengambil ${game.formatCard(target)} dari buangan dan menurunkan kombinasi${cekihLostStr}.`;
    broadcast(room);
    return;
  }

  if (m.t === 'meld') {
    if (room.step !== 'draw' && room.step !== 'act') {
      return err(p, 'Selesaikan pembuangan kartu kelebihan terlebih dahulu.');
    }
    const reqIds = Array.isArray(m.ids) ? [...new Set(m.ids.filter((x) => typeof x === 'string'))] : [];
    if (reqIds.length < 3) return err(p, 'Pilih minimal 3 kartu untuk diturunkan.');
    const cards = reqIds.map((id) => p.hand.find((c) => c.id === id));
    if (cards.some((c) => !c)) return err(p, 'Kartu tidak ditemukan di tangan.');
    if (!game.isMeld(cards)) return err(p, 'Kartu yang dipilih bukan kombinasi Seri atau Tris yang sah.');
    if (!game.isSeriMeld(cards) && !game.hasSeri(p)) {
      return err(p, 'Kamu harus menurunkan minimal 1 Seri terlebih dahulu sebelum menurunkan Tris.');
    }
    if (room.step === 'draw' && p.hand.length - cards.length < 1) {
      return err(p, 'Sisakan minimal 1 kartu di tangan.');
    }
    if (room.step === 'act' && p.hand.length - cards.length < 2) {
      return err(p, 'Sisakan minimal 2 kartu di tangan (1 untuk dibuang, 1 tetap di tangan).');
    }

    const usedSet = new Set(reqIds);
    p.hand = p.hand.filter((c) => !usedSet.has(c.id));
    p.melds.push(cards);
    if (p.cekih && !game.isCekihHandValid(p)) p.cekih = false;
    room.log = `${p.name} menurunkan ${game.isSeriMeld(cards) ? 'Seri' : 'Tris'} (${cards.length} kartu).`;
    broadcast(room);
    return;
  }

  if (m.t === 'extend') {
    return err(p, 'Kombinasi yang sudah turun di meja tidak dapat disambung lagi.');
  }

  if (m.t === 'discard') {
    if (room.step !== 'act') return err(p, 'Tarik kartu dulu sebelum membuang.');
    if (p.hand.length <= 1) return err(p, 'Tidak dapat membuang kartu terakhir; minimal 1 kartu harus tetap di tangan.');
    if (typeof m.id !== 'string' || !m.id) return err(p, 'Pilih 1 kartu untuk dibuang.');
    const card = p.hand.find((c) => c.id === m.id);
    if (!card) return err(p, 'Kartu tidak ditemukan.');
    if (card.rank === 0) return err(p, 'Kartu Joker tidak dapat dibuang ke tumpukan buangan.');
    performDiscard(room, pIdx, m.id);
    return;
  }

  if (m.t === 'overflow_discard') {
    if (room.step !== 'overflow') return err(p, 'Tidak sedang dalam tahap pembuangan kelebihan kartu.');
    const idx = Number(m.index);
    if (!Number.isInteger(idx) || idx < 0 || idx >= p.hand.length) {
      return err(p, 'Pilihan kartu kelebihan tidak valid.');
    }
    performOverflowDiscard(room, pIdx, idx);
    return;
  }

  if (m.t === 'pass_joker') {
    if (room.step !== 'act') return err(p, 'Belum waktunya melewati giliran.');
    if (!p.hand.length || !p.hand.every((c) => c.rank === 0)) {
      return err(p, 'Lewati giliran hanya berlaku jika seluruh sisa kartu di tangan adalah Joker.');
    }
    room.log = `${p.name} melewati giliran karena hanya tersisa Joker.`;
    advanceTurn(room);
    return;
  }

  if (m.t === 'ngetoom') {
    if (room.step !== 'act') return err(p, 'Tarik kartu terlebih dahulu sebelum menutup.');
    if (p.hand.length < 1 || p.hand.length > 8) {
      return err(p, 'Jumlah kartu di tangan tidak memenuhi syarat menutup.');
    }

    const selected = typeof m.id === 'string' && m.id ? p.hand.find((c) => c.id === m.id) : null;
    if (m.id && !selected) return err(p, 'Kartu tutupan yang dipilih tidak ada di tangan.');

    const needSeri = game.needSeriToClose(p);
    let best = null;

    for (const t of selected ? [selected] : p.hand) {
      const rem = p.hand.filter((c) => c !== t);
      let ms = null;
      if (rem.length >= 3 && rem.length <= 7) {
        const fs = game.canFormAllMelds(rem, needSeri);
        if (fs) ms = fs.melds;
      }
      if (ms && (!best || game.tutupanValue(t) > game.tutupanValue(best.tutupan))) {
        best = { tutupan: t, melds: ms };
      }
    }

    if (!best && p.cekih && p.hand.length >= 3 && p.hand.length <= 7) {
      const fs = game.canFormAllMelds(p.hand, needSeri);
      if (fs) best = { tutupan: selected || p.hand[p.hand.length - 1], melds: fs.melds };
    }

    if (!best) {
      if (p.hand.length <= 2) {
        return err(p, 'Sisa 1–2 kartu di tangan tidak bisa menutup. Ambil dari Deck dan buang 1 kartu.');
      }
      return err(p, needSeri
        ? 'Sisa kartu di tangan belum tersusun menjadi kombinasi sah dan masih butuh minimal 1 Seri (kamu sudah pernah ambil buangan).'
        : 'Sisa kartu di tangan belum tersusun menjadi Seri/Tris yang sah untuk menutup.');
    }

    const isNgetoom = !p.took && p.melds.length === 0;
    for (const rm of best.melds) p.melds.push(rm);
    p.hand = [];
    finishRound(room, pIdx, isNgetoom ? 'ngetoom' : 'biasa', best.tutupan, null);
    return;
  }

  if (m.t === 'cekih') {
    if (room.step !== 'act') return err(p, 'Tarik kartu dulu sebelum menyatakan CEKIH.');
    if (p.cekih) return err(p, 'Kamu sudah berstatus CEKIH.');

    if (m.id && (typeof m.id !== 'string' || !p.hand.some((c) => c.id === m.id))) {
      return err(p, 'Kartu yang dipilih tidak ada di tangan.');
    }

    const plans = game.findCekihPlans(p, false, m.id || null);
    if (!plans.length) {
      return err(p, 'Belum memenuhi syarat CEKIH (butuh minimal 1 Seri + sisa 1 atau 2 kartu tunggu setelah buang 1 kartu, maksimal 7 kartu sisa tangan).');
    }

    const plan = plans[0];
    if (plan.discardCard) {
      const di = p.hand.findIndex((c) => c.id === plan.discardCard.id);
      if (di !== -1) p.hand.splice(di, 1);
      room.discard.push(plan.discardCard);
      room.lastDiscard = { cardId: plan.discardCard.id, byIdx: pIdx };
    }
    p.cekih = true;

    room.log = plan.discardCard
      ? `${p.name} membuang ${game.formatCard(plan.discardCard)} dan menyatakan CEKIH!`
      : `${p.name} menyatakan CEKIH!`;
    advanceTurn(room);
    if (plan.discardCard) scheduleBotCekihWinIfAny(room, plan.discardCard, pIdx);
    return;
  }
}

setInterval(() => {
  const now = Date.now();
  if (_shuttingDown) return;
  for (const room of rooms.values()) {
    if (room.updatePaused) continue;
    if (!room.players.some((pl) => pl && !pl.isBot) && !room.emptyCleanupTimer) {
      closeRoom(room);
      continue;
    }
    if (room.phase !== 'play' || !room.deadline || now < room.deadline) continue;
    if (room.dealUntil && now < room.dealUntil) continue;
    const cur = room.players[room.turn];
    if (!cur) continue;
    if (cur.isBot && now < room.deadline + 3000) continue;

    if (room.step === 'overflow') {
      performOverflowDiscard(room, room.turn, 0);
      continue;
    }
    if (room.step === 'draw') {
      if (room.deck.length === 0) {
        finishRound(room, null, 'deck_empty', null, null);
        continue;
      }
      cur.hand.push(room.deck.pop());
      if (room.deck.length === 0) room.finalRoundTurn = true;
      room.step = 'act';
    }
    if (room.step === 'act') {
      if (cur.hand.length > 0 && cur.hand.every((c) => c.rank === 0)) {
        room.log = `Waktu habis! ${cur.name} melewati giliran.`;
        advanceTurn(room);
      } else {
        const nonJkList = cur.hand.filter((c) => c.rank !== 0);
        const nonJk = cur.cekih ? nonJkList[nonJkList.length - 1] : nonJkList[0];
        if (nonJk) {
          performDiscard(room, room.turn, nonJk.id);
        } else {
          advanceTurn(room);
        }
      }
    }
  }
}, 1000);

const _staticCache = new Map();
function loadStaticAsset(fileName) {
  if (_staticCache.has(fileName)) return _staticCache.get(fileName);
  try {
    const raw = fs.readFileSync(path.join(__dirname, fileName));
    const gz = zlib.gzipSync(raw, { level: 6 });
    const entry = { raw, gz };
    _staticCache.set(fileName, entry);
    return entry;
  } catch {
    return null;
  }
}
function sendStaticAsset(req, res, fileName, contentType) {
  const entry = loadStaticAsset(fileName);
  if (!entry) { res.writeHead(404); return res.end(); }
  const acceptEnc = String(req.headers['accept-encoding'] || '');
  if (/\bgzip\b/i.test(acceptEnc)) {
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Encoding': 'gzip',
      'Vary': 'Accept-Encoding',
      'Cache-Control': 'no-cache'
    });
    return res.end(entry.gz);
  }
  res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
  return res.end(entry.raw);
}

const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];
  if (reqPath === '/' || reqPath === '/index.html') {
    return sendStaticAsset(req, res, 'index.html', 'text/html; charset=utf-8');
  } else if (reqPath === '/manifest.json') {
    return sendStaticAsset(req, res, 'manifest.json', 'application/manifest+json; charset=utf-8');
  } else if (reqPath === '/sw.js') {
    return sendStaticAsset(req, res, 'sw.js', 'application/javascript; charset=utf-8');
  } else if (reqPath === '/RemiCekih.apk') {
    const apkPath = path.join(__dirname, 'RemiCekih.apk');
    if (fs.existsSync(apkPath)) {
      const stat = fs.statSync(apkPath);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': 'attachment; filename="RemiCekih.apk"',
        'Content-Length': stat.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(apkPath).pipe(res);
    } else {
      res.writeHead(302, {
        'Location': 'https://github.com/Frds25/remi-cekih/releases/latest/download/RemiCekih.apk',
        'Cache-Control': 'no-cache'
      });
      res.end();
    }
  } else if (reqPath === '/icon-192.png' || reqPath === '/icon-512.png' || reqPath === '/favicon.ico') {
    const fileName = reqPath === '/favicon.ico' ? 'icon-192.png' : reqPath.slice(1);
    fs.readFile(path.join(__dirname, fileName), (errRead, data) => {
      if (errRead) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'no-cache, must-revalidate' });
      res.end(data);
    });
  } else if (reqPath === '/api/leaderboard') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ list: getTopLeaderboard(10) }));
  } else if (reqPath === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ ok: true, bootId: SERVER_BOOT_ID }));
  } else if (reqPath === '/api/rtc-config') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(getRtcConfig()));
  } else if (/^\/google[a-zA-Z0-9_-]+\.html$/.test(reqPath)) {
    const gPath = path.join(__dirname, reqPath.slice(1));
    fs.readFile(gPath, (errRead, data) => {
      if (errRead) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(data);
    });
  } else if (reqPath === '/robots.txt') {
    const rPath = path.join(__dirname, 'robots.txt');
    const hostProto = req.headers['x-forwarded-proto'] || 'https';
    const hostName = req.headers.host || 'boboiboy-nyekih.up.railway.app';
    fs.readFile(rPath, (errRead, data) => {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(errRead ? `User-agent: *\nAllow: /\nSitemap: ${hostProto}://${hostName}/sitemap.xml\n` : data);
    });
  } else if (reqPath === '/sitemap.xml') {
    const hostProto = req.headers['x-forwarded-proto'] || 'https';
    const hostName = req.headers.host || 'boboiboy-nyekih.up.railway.app';
    const today = new Date().toISOString().slice(0, 10);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${hostProto}://${hostName}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(xml);
  } else {
    res.writeHead(404);
    res.end();
  }
});

const wss = new WebSocket.Server({ server });

function getPublicRoomsList() {
  const list = [];
  for (const room of rooms.values()) {
    const humanCount = room.players.filter((pl) => pl && !pl.isBot).length;
    if (humanCount === 0) continue;
    const botCount = room.players.filter((pl) => pl && pl.isBot).length;
    const totalSeats = room.players.filter(Boolean).length;
    const hostPl = room.players.find((pl) => pl && !pl.isBot && pl.token === room.hostToken) || room.players.find((pl) => pl && !pl.isBot) || room.players.find(Boolean);
    list.push({
      code: room.code,
      phase: room.phase,
      round: room.round || 0,
      humanCount,
      botCount,
      totalSeats,
      spectatorCount: (room.spectators || []).length,
      targetScore: room.targetScore || 400,
      turnSec: Math.round((room.turnMs || TURN_MS) / 1000),
      hostName: hostPl ? hostPl.name : 'Host',
      canJoin: room.phase === 'lobby' && totalSeats < 4,
      canTakeBot: room.phase !== 'lobby' && botCount > 0,
      canSpectate: true
    });
  }
  list.sort((a, b) => (b.canJoin - a.canJoin) || (b.canTakeBot - a.canTakeBot) || (b.humanCount - a.humanCount));
  return list;
}

function getOnlineUsersList() {
  const list = [];
  for (const client of wss.clients) {
    if (client.readyState !== WebSocket.OPEN || !client._clientId) continue;
    const pres = client._presence || { name: '', device: 'Perangkat' };
    const r = client._room || client._spectateRoom;
    const pl = client._player;
    const rawName = (pl && !pl.isBot && pl.name) ? pl.name : (pres.name || '');
    const cleanName = String(rawName).trim().slice(0, 14);
    const device = String(pres.device || 'Perangkat').trim().slice(0, 32) || 'Perangkat';
    const hasName = cleanName.length > 0;
    const label = hasName ? cleanName : device;
    const status = client._spectateRoom ? 'spectating' : (r ? (r.phase === 'lobby' ? 'waiting' : 'playing') : 'lobby');
    const lb = cleanName ? leaderboard.get(cleanName.toLowerCase()) : null;
    const avatar = (pl && !pl.isBot && pl.avatar) ? pl.avatar : (pres.avatar || (lb && lb.avatar) || '');
    const pStats = pres.stats || {};
    const stats = {
      roundsPlayed: Math.max((lb && lb.roundsPlayed) || 0, pStats.roundsPlayed || 0),
      wins: Math.max((lb && lb.wins) || 0, pStats.wins || 0),
      cekih: Math.max((lb && lb.cekih) || 0, pStats.cekih || 0),
      ngetoom: Math.max((lb && lb.ngetoom) || 0, pStats.ngetoom || 0),
      bestScore: Math.max((lb && lb.bestScore) || 0, pStats.bestScore || 0)
    };
    list.push({
      id: client._clientId,
      label,
      hasName,
      device,
      status,
      roomCode: r ? r.code : null,
      avatar,
      stats
    });
  }
  const rank = { lobby: 0, waiting: 1, playing: 2, spectating: 3 };
  list.sort((a, b) => (rank[a.status] - rank[b.status]) || a.label.localeCompare(b.label));
  return list;
}

let _presenceTimer = null;
function broadcastPresence() {
  clearTimeout(_presenceTimer);
  _presenceTimer = setTimeout(() => {
    const payload = JSON.stringify({ t: 'online_users', list: getOnlineUsersList(), rooms: getPublicRoomsList() });
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        try { client.send(payload); } catch {}
      }
    }
  }, 80);
}

wss.on('connection', (ws) => {
  ws._clientId = crypto.randomBytes(4).toString('hex');
  ws._presence = { id: ws._clientId, name: '', device: 'Perangkat' };
  try {
    ws.send(JSON.stringify({ t: 'presence_ack', id: ws._clientId, bootId: SERVER_BOOT_ID, rtcConfig: getRtcConfig(), list: getOnlineUsersList(), rooms: getPublicRoomsList() }));
  } catch {}
  ws.missedPings = 0;
  ws.on('pong', () => { ws.missedPings = 0; });
  ws.on('error', (err) => {
    console.error('WebSocket client error:', err && err.message ? err.message : err);
  });
  ws.on('message', (raw) => {
    ws.missedPings = 0;
    try {
      handleMessage(ws, raw);
    } catch (e) {
      console.error('WebSocket message error:', e);
    }
  });
  ws.on('close', () => {
    if (_shuttingDown) return;
    detachSocketFromRoom(ws);
    broadcastPresence();
  });
});

const wsHeartbeat = setInterval(() => {
  wss.clients.forEach((ws) => {
    ws.missedPings = (ws.missedPings || 0) + 1;
    if (ws.missedPings > 2) return ws.terminate();
    try { ws.ping(); } catch {}
  });
}, 20000);

wss.on('close', () => clearInterval(wsHeartbeat));

restoreRoomsSnapshot();

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server Remi Cekih berjalan di http://localhost:${PORT} (data: ${DATA_DIR})`);
});

function handleGracefulShutdown(sig) {
  if (_shuttingDown) return;
  _shuttingDown = true;
  console.log(`Menerima ${sig}, menjeda seluruh room, menyimpan snapshot & mengirim hitung mundur update...`);
  for (const room of rooms.values()) {
    clearRoomTimers(room);
    room.updatePaused = true;
  }
  saveRoomsSnapshot();
  const payload = JSON.stringify({
    t: 'update_countdown',
    seconds: 10,
    msg: 'Pembaruan sedang berlangsung'
  });
  let activeClients = 0;
  for (const client of wss.clients) {
    if (client.readyState === WebSocket.OPEN) {
      activeClients++;
      try { client.send(payload); } catch {}
    }
  }
  const finishShutdown = () => {
    try { wss.close(); } catch {}
    try { server.close(() => process.exit(0)); } catch { process.exit(0); }
    setTimeout(() => process.exit(0), 800).unref();
  };
  if (activeClients === 0) {
    finishShutdown();
  } else {
    setTimeout(finishShutdown, 8500);
  }
}

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
