// Mesin Aturan Remi CEKIH — Single Source of Truth
// Rank: 2-10, J=11, Q=12, K=13, A=14, Joker=0.

const SUITS = ['S', 'H', 'D', 'C'];
const SUIT_NAME = { S: 'Sekop', H: 'Hati', D: 'Wajik', C: 'Keriting' };
function formatCard(cOrId) {
  const id = typeof cOrId === 'string' ? cOrId : (cOrId && cOrId.id);
  if (!id) return '';
  if (id.startsWith('JK')) return 'Joker';
  const suit = id.slice(-1);
  const rank = id.slice(0, -1);
  return SUIT_NAME[suit] ? `${rank} ${SUIT_NAME[suit]}` : id;
}

const LETTER_TO_RANK = { J: 11, Q: 12, K: 13, A: 14 };

function rankLabel(rank) {
  if (rank === 0) return 'JK';
  if (rank === 14) return 'A';
  if (rank === 13) return 'K';
  if (rank === 12) return 'Q';
  if (rank === 11) return 'J';
  return String(rank);
}

function parseCard(str, jokerIdx = 1) {
  if (!str) return null;
  if (str === 'JK' || str.startsWith('JK')) {
    return { id: str === 'JK' ? `JK${jokerIdx}` : str, rank: 0, suit: null };
  }
  const suit = str.slice(-1);
  const r = str.slice(0, -1);
  const rank = LETTER_TO_RANK[r] || parseInt(r, 10);
  if (!rank || !SUITS.includes(suit)) return null;
  return { id: `${rankLabel(rank)}${suit}`, rank, suit };
}

function createDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (let rank = 2; rank <= 14; rank++) {
      deck.push({ id: `${rankLabel(rank)}${suit}`, rank, suit });
    }
  }
  deck.push({ id: 'JK1', rank: 0, suit: null });
  deck.push({ id: 'JK2', rank: 0, suit: null });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function cardBaseVal(rank) {
  if (rank === 0) return 250;
  if (rank === 14) return 15;
  if (rank >= 11) return 10;
  return 5;
}

// Nilai Kartu Tutupan saat menutup (Menutup Biasa / CEKIH):
// 2-10 = 50, J/Q/K = 100, AS = 150, Joker = 500
function tutupanValue(c) {
  if (!c) return 50;
  if (c.rank === 0) return 500;
  if (c.rank === 14) return 150;
  if (c.rank >= 11) return 100;
  return 50;
}

// Denda Kartu Mati (kartu kelebihan > 7 yang dibuang):
// 2-10 = -50, J/Q/K = -100, AS = -150, Joker = -250
function deadCardPenalty(c) {
  if (!c) return 50;
  if (c.rank === 0) return 250;
  if (c.rank === 14) return 150;
  if (c.rank >= 11) return 100;
  return 50;
}

function isMeld(cards) {
  if (!Array.isArray(cards) || cards.length < 3 || cards.length > 9) return false;
  const reg = cards.filter((c) => c && c.rank !== 0);
  const jk = cards.length - reg.length;
  if (jk > 1 || reg.length < 2) return false;

  // Tris / Four: angka sama, simbol berbeda (3-4 kartu)
  if (
    cards.length <= 4 &&
    reg.every((c) => c.rank === reg[0].rank) &&
    new Set(reg.map((c) => c.suit)).size === reg.length
  ) {
    return true;
  }

  // Seri: simbol sama, kelompok angka (2-10, maks 9) atau kelompok raja (J-Q-K, tepat 3)
  if (!reg.every((c) => c.suit === reg[0].suit)) return false;

  const isNumberGroup = reg.every((c) => c.rank >= 2 && c.rank <= 10);
  const isRoyalGroup = reg.every((c) => c.rank >= 11 && c.rank <= 13);
  if (!isNumberGroup && !isRoyalGroup) return false;

  const ranks = reg.map((c) => c.rank).sort((a, b) => a - b);
  for (let i = 1; i < ranks.length; i++) {
    if (ranks[i] === ranks[i - 1]) return false;
  }
  const gaps = ranks[ranks.length - 1] - ranks[0] + 1 - ranks.length;
  if (gaps > jk) return false;

  return isNumberGroup ? cards.length <= 9 : cards.length === 3;
}

function isSeriMeld(cards) {
  if (!isMeld(cards)) return false;
  const reg = cards.filter((c) => c.rank !== 0);
  return reg.length >= 2 && reg.every((c) => c.suit === reg[0].suit) && reg[0].rank !== reg[1].rank;
}

function hasSeri(player) {
  return (player && Array.isArray(player.melds) ? player.melds : []).some((m) => isSeriMeld(m));
}

// Menutup Biasa tanpa ambil buangan boleh Tris semua jika semua dari Deck;
// jika pernah ambil buangan, wajib ada minimal 1 Seri.
function needSeriToClose(player) {
  return !!(player && player.took) && !hasSeri(player);
}

function findBestMelds(cards) {
  const n = cards.length;
  if (n < 3 || n > 14) return [];
  const candidates = [];
  const maxLen = Math.min(9, n);

  function gen(start, mask, chosen) {
    if (chosen.length >= 3 && chosen.length <= maxLen) {
      if (isMeld(chosen)) {
        const seri = isSeriMeld(chosen);
        const weight = seri ? 100000 + chosen.length * 2000 : 200 + chosen.length * 30;
        candidates.push({ mask, cards: [...chosen], isSeri: seri, weight });
      }
    }
    if (chosen.length === maxLen) return;
    for (let i = start; i < n; i++) {
      chosen.push(cards[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  }
  gen(0, 0, []);

  const memo = new Map();
  function solve(usedMask) {
    if (memo.has(usedMask)) return memo.get(usedMask);
    let best = { score: 0, list: [] };
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if ((usedMask & c.mask) !== 0) continue;
      const sub = solve(usedMask | c.mask);
      const total = c.weight + sub.score;
      if (total > best.score) {
        best = { score: total, list: [c, ...sub.list] };
      }
    }
    memo.set(usedMask, best);
    return best;
  }
  return solve(0).list;
}

function findValidMeldSets(cards) {
  const n = cards.length;
  if (n < 3 || n > 7) return [{ mask: 0, melds: [], hasSeri: false, score: 0 }];

  const candidates = [];
  function gen(start, mask, chosen) {
    if (chosen.length >= 3 && chosen.length <= n) {
      if (isMeld(chosen)) {
        const seri = isSeriMeld(chosen);
        const weight = seri ? 100000 + chosen.length * 2000 : 200 + chosen.length * 30;
        candidates.push({ mask, cards: [...chosen], isSeri: seri, weight });
      }
    }
    if (chosen.length === n) return;
    for (let i = start; i < n; i++) {
      chosen.push(cards[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  }
  gen(0, 0, []);

  const results = [];
  function dfs(idx, usedMask, picked, hasSeriFlag, score) {
    results.push({ mask: usedMask, melds: [...picked], hasSeri: hasSeriFlag, score });
    for (let i = idx; i < candidates.length; i++) {
      const c = candidates[i];
      if ((usedMask & c.mask) !== 0) continue;
      picked.push(c.cards);
      dfs(i + 1, usedMask | c.mask, picked, hasSeriFlag || c.isSeri, score + c.weight);
      picked.pop();
    }
  }
  dfs(0, 0, [], false, 0);
  results.sort((a, b) => b.score - a.score);
  return results;
}

function canFormAllMelds(cards, requireSeri) {
  if (!cards.length || cards.length > 7) return null;
  const fullMask = (1 << cards.length) - 1;
  const sets = findValidMeldSets(cards);
  return sets.find((s) => s.mask === fullMask && (!requireSeri || s.hasSeri)) || null;
}

function isValidTwoCardWait(pair, hasAnySeri) {
  if (!hasAnySeri || !Array.isArray(pair) || pair.length !== 2) return false;
  const [a, b] = pair;
  if (a.rank === 0 && b.rank === 0) return false;
  if (a.rank === 0 || b.rank === 0) return true;

  if (a.rank === b.rank && a.suit !== b.suit) return true;

  if (a.suit === b.suit) {
    const isNum = a.rank >= 2 && a.rank <= 10 && b.rank >= 2 && b.rank <= 10;
    if (isNum && Math.abs(a.rank - b.rank) <= 2) return true;

    const isRoyal = a.rank >= 11 && a.rank <= 13 && b.rank >= 11 && b.rank <= 13;
    if (isRoyal && a.rank !== b.rank) return true;
  }

  return false;
}

function isCekihHandValid(player) {
  if (!player || !Array.isArray(player.hand)) return false;
  const hand = player.hand;
  if (hand.length < 1 || hand.length > 7) return false;
  const alreadyHasSeri = hasSeri(player);
  const meldSets = findValidMeldSets(hand);
  for (const ms of meldSets) {
    const leftover = [];
    for (let j = 0; j < hand.length; j++) {
      if ((ms.mask & (1 << j)) === 0) leftover.push(hand[j]);
    }
    const hasAnySeri = alreadyHasSeri || ms.hasSeri;
    const totalMeldsCount = player.melds.length + ms.melds.length;
    if (!hasAnySeri || totalMeldsCount < 1) continue;
    if (leftover.length === 0 && totalMeldsCount >= 1) return true;
    if (leftover.length === 1) return true;
    if (leftover.length === 2 && isValidTwoCardWait(leftover, hasAnySeri)) return true;
  }
  return false;
}

function findCekihPlans(player, lock, preferredDiscardId = null) {
  if (!player || lock || player.cekih) return [];
  const hand = player.hand;
  const alreadyHasSeri = hasSeri(player);
  const allPlans = [];

  if (hand.length < 2 || hand.length > 8) return [];

  for (let i = 0; i < hand.length; i++) {
    const disc = hand[i];
    if (disc.rank === 0) continue;

    const rem = hand.filter((_, idx) => idx !== i);
    if (rem.length > 7) continue;

    const meldSets = findValidMeldSets(rem);
    for (const ms of meldSets) {
      const leftover = [];
      for (let j = 0; j < rem.length; j++) {
        if ((ms.mask & (1 << j)) === 0) leftover.push(rem[j]);
      }

      const hasAnySeri = alreadyHasSeri || ms.hasSeri;
      const totalMeldsCount = player.melds.length + ms.melds.length;
      if (!hasAnySeri || totalMeldsCount < 1) continue;

      if (leftover.length === 0) {
        allPlans.push({
          discardCard: disc,
          autoMelds: ms.melds,
          waitingCards: []
        });
      } else if (leftover.length === 1) {
        allPlans.push({
          discardCard: disc,
          autoMelds: ms.melds,
          waitingCards: leftover
        });
      } else if (leftover.length === 2 && isValidTwoCardWait(leftover, hasAnySeri)) {
        allPlans.push({
          discardCard: disc,
          autoMelds: ms.melds,
          waitingCards: leftover
        });
      }
    }
  }

  if (preferredDiscardId) {
    const filtered = allPlans.filter((pl) => pl.discardCard && pl.discardCard.id === preferredDiscardId);
    if (!filtered.length) return [];
    filtered.sort((a, b) => b.waitingCards.length - a.waitingCards.length);
    return filtered;
  }

  allPlans.sort((a, b) => b.waitingCards.length - a.waitingCards.length);
  return allPlans;
}

function partitionMelds(cards, requireSeri) {
  if (!cards.length) return requireSeri ? null : [];
  if (cards.length < 3) return null;
  const [first, ...rest] = cards;
  for (let mask = 0; mask < (1 << rest.length); mask++) {
    const pick = [first];
    const other = [];
    for (let i = 0; i < rest.length; i++) ((mask >> i) & 1 ? pick : other).push(rest[i]);
    if (pick.length < 3 || !isMeld(pick)) continue;
    const sub = partitionMelds(other, requireSeri && !isSeriMeld(pick));
    if (sub) return [pick, ...sub];
  }
  return null;
}

function couldConnect(c, hand) {
  const grp = (r) => (r >= 2 && r <= 10 ? 1 : r >= 11 && r <= 13 ? 2 : 0);
  return hand.some((o) => {
    if (o.rank === 0) return false;
    if (o.rank === c.rank && o.suit !== c.suit) return true;
    return o.suit === c.suit && o.rank !== c.rank && grp(o.rank) !== 0 &&
      grp(o.rank) === grp(c.rank) && Math.abs(o.rank - c.rank) <= 2;
  });
}

function findDiscardWin(p, c) {
  if (!p || !p.cekih || !c || c.rank === 0) return null;
  const hand = p.hand;
  if (!hand.length || hand.length > 7) return null;
  if (!couldConnect(c, hand)) return null;
  const needSeri = !hasSeri(p);
  const all = [...hand, c];

  let best = null;
  for (const t of hand) {
    const ms = partitionMelds(all.filter((x) => x !== t), needSeri);
    if (ms && (!best || tutupanValue(t) > tutupanValue(best.tutupan))) {
      best = { tutupan: t, melds: ms };
    }
  }
  if (best) return best;

  const full = partitionMelds(all, needSeri);
  return full ? { tutupan: c, melds: full } : null;
}

// Sinkronisasi kartu tunggu CEKIH dengan kartu buangan & kartu mati
function getCekihSyncInfo(player, discard, deadCards, lock) {
  if (!player) return null;
  let simPlayer = null;
  let cekihDiscardIds = [];

  if (player.cekih) {
    simPlayer = player;
  } else if (!lock) {
    const plans = findCekihPlans(player, lock);
    if (!plans.length) return null;
    cekihDiscardIds = [...new Set(plans.map((pl) => pl.discardCard.id))];
    const bestPlan = plans[0];
    simPlayer = {
      melds: player.melds,
      hand: player.hand.filter((c) => c.id !== bestPlan.discardCard.id),
      cekih: true
    };
  } else {
    return null;
  }

  const ownIds = new Set([
    ...simPlayer.hand.map((c) => c.id),
    ...(simPlayer.melds || []).flat().map((c) => c.id)
  ]);
  const discardMap = new Map();
  (discard || []).forEach((c, idx) => {
    discardMap.set(c.id, { idx, fromTop: discard.length - idx });
  });
  const deadSet = new Set((deadCards || []).map((c) => c.id));

  const waitingIds = [];
  const inDiscard = [];
  const aliveIds = [];

  for (const s of SUITS) {
    for (let r = 2; r <= 14; r++) {
      const candId = `${rankLabel(r)}${s}`;
      if (ownIds.has(candId)) continue;
      const cand = { id: candId, rank: r, suit: s };
      if (findDiscardWin(simPlayer, cand)) {
        waitingIds.push(candId);
        if (discardMap.has(candId)) {
          const pos = discardMap.get(candId);
          inDiscard.push({ id: candId, pos: pos.idx + 1, fromTop: pos.fromTop });
        } else if (!deadSet.has(candId)) {
          aliveIds.push(candId);
        }
      }
    }
  }

  return {
    cekihDiscardIds,
    waitingIds,
    inDiscard,
    aliveIds
  };
}

function getPurpleIdsForPlayer(room, pIdx) {
  const p = room.players[pIdx];
  if (!p || !p.cekih) return [];
  return room.discard.filter((c) => findDiscardWin(p, c)).map((c) => c.id);
}

function evaluatePlayerStatus(room, pIdx) {
  const p = room.players[pIdx];
  if (!p) return { tersusun: 0, toom: false, cekih: false };
  const hand = p.hand;
  const needSeri = needSeriToClose(p);
  let toom = false;

  if (!room.lock && hand.length >= 1 && hand.length <= 8) {
    if (p.cekih && hand.length >= 3 && hand.length <= 7 && canFormAllMelds(hand, needSeri)) {
      toom = true;
    }
    for (let i = 0; i < hand.length; i++) {
      const rem = hand.filter((_, idx) => idx !== i);
      if (rem.length === 0) {
        if (!needSeri && p.melds.length > 0) toom = true;
      } else if (rem.length <= 7 && canFormAllMelds(rem, needSeri)) {
        toom = true;
      }
    }
  }

  const bestMelds = findBestMelds(hand);
  let tersusun = 0;
  for (const m of bestMelds) tersusun += m.cards.length;

  const cekih = !room.lock && !p.cekih && findCekihPlans(p, room.lock).length > 0;
  return { tersusun, toom, cekih };
}

function validHandForDiscardTake(handCards) {
  const nonJk = handCards.filter((c) => c.rank !== 0);
  const jk = handCards.length - nonJk.length;
  if (nonJk.length < 1) return false;
  if (jk > 0 && nonJk.length < 2) return false;
  return true;
}

function resolveTakeMeld(target, hand, aboveDiscard, playerHasSeri, preferredDiscardIds) {
  const totalAbove = 1 << aboveDiscard.length;
  const candidates = [];

  for (let mask = 0; mask < totalAbove; mask++) {
    const sub = [];
    let hasJk = false;
    for (let i = 0; i < aboveDiscard.length; i++) {
      if ((mask & (1 << i)) !== 0) {
        if (aboveDiscard[i].rank === 0) {
          hasJk = true;
          break;
        }
        sub.push(aboveDiscard[i]);
      }
    }
    if (hasJk) continue;

    const meld = [target, ...hand, ...sub];
    if (isMeld(meld) && (isSeriMeld(meld) || playerHasSeri)) {
      const usedSet = new Set(sub.map((c) => c.id));
      candidates.push({
        meld,
        isSeri: isSeriMeld(meld),
        subIds: sub.map((c) => c.id),
        leftoverAbove: aboveDiscard.filter((c) => !usedSet.has(c.id))
      });
    }
  }

  if (!candidates.length) return null;

  if (Array.isArray(preferredDiscardIds)) {
    const prefSig = [...new Set(preferredDiscardIds)].sort().join('|');
    const exact = candidates.find((c) => [...c.subIds].sort().join('|') === prefSig);
    if (exact) return exact;
  }

  candidates.sort((a, b) => {
    if (a.isSeri !== b.isSeri) return a.isSeri ? -1 : 1;
    return b.meld.length - a.meld.length;
  });
  return candidates[0];
}

// ---------- Perhitungan Poin Akhir Ronde & Match ----------
function sumRawVal(cards) {
  return cards.reduce((t, c) => t + cardBaseVal(c.rank), 0);
}

function meldPointValue(m) {
  const nonJk = m.filter((c) => c.rank !== 0);
  const refVal = nonJk.length ? cardBaseVal(nonJk[0].rank) : 5;
  return m.reduce((t, c) => t + (c.rank === 0 ? refVal : cardBaseVal(c.rank)), 0);
}

function bestHandArrangement(hand, tableHasSeri) {
  const n = hand.length;
  const none = { melds: [], hasSeri: false };
  if (n < 3 || n > 14) return none;

  const cands = [];
  (function gen(start, mask, chosen) {
    if (chosen.length >= 3 && isMeld(chosen)) {
      cands.push({
        mask,
        cards: [...chosen],
        isSeri: isSeriMeld(chosen),
        gain: meldPointValue(chosen) + sumRawVal(chosen)
      });
    }
    if (chosen.length === Math.min(9, n)) return;
    for (let i = start; i < n; i++) {
      chosen.push(hand[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  })(0, 0, []);
  if (!cands.length) return none;

  const byLow = Array.from({ length: n }, () => []);
  for (const c of cands) byLow[31 - Math.clz32(c.mask & -c.mask)].push(c);

  const memo = new Map();
  function solve(used, need) {
    let i = 0;
    while (i < n && ((used >> i) & 1)) i++;
    if (i >= n) return need ? null : { gain: 0, list: [] };
    const key = used * 2 + (need ? 1 : 0);
    if (memo.has(key)) return memo.get(key);

    let best = solve(used | (1 << i), need);
    for (const c of byLow[i]) {
      if (c.mask & used) continue;
      const sub = solve(used | c.mask, need && !c.isSeri);
      if (sub && (!best || c.gain + sub.gain > best.gain)) {
        best = { gain: c.gain + sub.gain, list: [c, ...sub.list] };
      }
    }
    memo.set(key, best);
    return best;
  }

  const res = solve(0, !tableHasSeri);
  if (!res) return none;
  return { melds: res.list.map((c) => c.cards), hasSeri: res.list.some((c) => c.isSeri) };
}

function scoreHandAndTable(pl, allowNoSeri = false) {
  const tableSeri = hasSeri(pl) || allowNoSeri;
  const arr = bestHandArrangement(pl.hand, tableSeri);
  const seriOverall = tableSeri || arr.hasSeri;
  let meldPts = 0;
  let leftoverPenalty = 0;

  for (const m of pl.melds) {
    if (seriOverall) meldPts += meldPointValue(m);
    else leftoverPenalty += sumRawVal(m);
  }

  if (seriOverall) {
    const inMeld = new Set(arr.melds.flat());
    for (const m of arr.melds) meldPts += meldPointValue(m);
    for (const c of pl.hand) if (!inMeld.has(c)) leftoverPenalty += cardBaseVal(c.rank);
  } else {
    leftoverPenalty += sumRawVal(pl.hand);
  }

  return {
    pts: meldPts - leftoverPenalty,
    meldPts,
    leftoverPenalty,
    hasSeri: seriOverall
  };
}

function matchEnd(scores) {
  if (!Array.isArray(scores) || !scores.length) return null;
  if (!scores.some((s) => s >= 1000 || s <= -1000)) return null;
  return { champion: scores.indexOf(Math.max(...scores)) };
}

// ---------- AI Bot Helpers ----------
function synergy(c, hand) {
  if (c.rank === 0) return 100;
  let s = 0;
  for (const o of hand) {
    if (o === c || o.rank === 0) continue;
    if (o.rank === c.rank && o.suit !== c.suit) s += 3;
    if (o.suit === c.suit) {
      const sameGroup =
        (c.rank >= 2 && c.rank <= 10 && o.rank >= 2 && o.rank <= 10) ||
        (c.rank >= 11 && c.rank <= 13 && o.rank >= 11 && o.rank <= 13);
      if (sameGroup) {
        const d = Math.abs(o.rank - c.rank);
        if (d === 1) s += 3;
        else if (d === 2) s += 2;
      }
    }
  }
  return s;
}

function bestBotDiscard(hand) {
  const bestMelds = findBestMelds(hand);
  const protectedIds = new Set();
  for (const m of bestMelds) {
    for (const c of m.cards) protectedIds.add(c.id);
  }
  const candidates = hand.filter((c) => c.rank !== 0 && !protectedIds.has(c.id));
  const pool = candidates.length ? candidates : hand.filter((c) => c.rank !== 0);
  if (!pool.length) return null;

  pool.sort((a, b) => {
    const synDiff = synergy(a, hand) - synergy(b, hand);
    if (synDiff !== 0) return synDiff;
    return cardBaseVal(b.rank) - cardBaseVal(a.rank);
  });
  return pool[0];
}

function findBotTake(hand, discard, playerHasSeri) {
  const maxD = Math.min(7, discard.length);
  for (let d = 1; d <= maxD; d++) {
    const preview = discard.slice(discard.length - d);
    const target = preview[0];
    const above = preview.slice(1);

    for (let i = 0; i < hand.length; i++) {
      for (let j = i + 1; j < hand.length; j++) {
        const pair = [hand[i], hand[j]];
        if (!validHandForDiscardTake(pair)) continue;
        const res = resolveTakeMeld(target, pair, above, playerHasSeri, null);
        if (res && (res.isSeri || playerHasSeri)) {
          return { depth: d, usedHandIds: pair.map((c) => c.id), res };
        }
      }
    }

    if (above.length > 0) {
      for (let i = 0; i < hand.length; i++) {
        const single = [hand[i]];
        if (!validHandForDiscardTake(single)) continue;
        const res = resolveTakeMeld(target, single, above, playerHasSeri, null);
        if (res && (res.isSeri || playerHasSeri)) {
          return { depth: d, usedHandIds: single.map((c) => c.id), res };
        }
      }
    }
  }
  return null;
}

module.exports = {
  SUITS,
  rankLabel,
  formatCard,
  parseCard,
  createDeck,
  cardBaseVal,
  tutupanValue,
  deadCardPenalty,
  isMeld,
  isSeriMeld,
  hasSeri,
  needSeriToClose,
  findBestMelds,
  findValidMeldSets,
  canFormAllMelds,
  isValidTwoCardWait,
  isCekihHandValid,
  findCekihPlans,
  partitionMelds,
  couldConnect,
  findDiscardWin,
  getCekihSyncInfo,
  getPurpleIdsForPlayer,
  evaluatePlayerStatus,
  validHandForDiscardTake,
  resolveTakeMeld,
  sumRawVal,
  meldPointValue,
  bestHandArrangement,
  scoreHandAndTable,
  matchEnd,
  synergy,
  bestBotDiscard,
  findBotTake
};