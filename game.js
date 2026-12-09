const SUITS = ['S', 'H', 'D', 'C'];
const NAMA_SUIT = { S: 'Sekop', H: 'Hati', D: 'Wajik', C: 'Keriting' };

function rankLabel(r) {
  return r === 0 ? 'JK' : r === 14 ? 'A' : r === 13 ? 'K' : r === 12 ? 'Q' : r === 11 ? 'J' : String(r);
}

function formatCard(cOrId) {
  const id = typeof cOrId === 'string' ? cOrId : (cOrId && cOrId.id);
  if (!id) return '';
  if (id.startsWith('JK')) return 'Joker';
  const s = id.slice(-1);
  return NAMA_SUIT[s] ? `${id.slice(0, -1)} ${NAMA_SUIT[s]}` : id;
}

function parseCard(id) {
  if (!id || typeof id !== 'string') return null;
  if (id === 'JK1' || id === 'JK2') return { id, rank: 0, suit: 'J' };
  const s = id.slice(-1);
  if (!SUITS.includes(s)) return null;
  const rStr = id.slice(0, -1);
  const r = rStr === 'A' ? 14 : rStr === 'K' ? 13 : rStr === 'Q' ? 12 : rStr === 'J' ? 11 : parseInt(rStr, 10);
  if (!Number.isInteger(r) || r < 2 || r > 14) return null;
  return { id, rank: r, suit: s };
}

function createDeck() {
  const deck = [];
  for (const s of SUITS) {
    for (let r = 2; r <= 14; r++) {
      deck.push({ id: `${rankLabel(r)}${s}`, rank: r, suit: s });
    }
  }
  deck.push({ id: 'JK1', rank: 0, suit: 'J' });
  deck.push({ id: 'JK2', rank: 0, suit: 'J' });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function cardBaseVal(r) {
  if (r === 0) return 250;
  if (r === 14) return 15;
  if (r >= 11) return 10;
  return 5;
}

function tutupanValue(c) {
  if (!c) return 0;
  if (c.rank === 0) return 500;
  if (c.rank === 14) return 150;
  if (c.rank >= 11) return 100;
  return 50;
}

function deadCardPenalty(c) {
  if (!c) return 0;
  if (c.rank === 0) return 250;
  if (c.rank === 14) return 150;
  if (c.rank >= 11) return 100;
  return 50;
}

function isSeriMeld(cards) {
  if (!Array.isArray(cards) || cards.length < 3 || cards.length > 9) return false;
  const jkCount = cards.filter((c) => c.rank === 0).length;
  if (jkCount > 1) return false;
  const normals = cards.filter((c) => c.rank !== 0);
  if (normals.length < 2) return false;
  const suit = normals[0].suit;
  if (!normals.every((c) => c.suit === suit)) return false;

  const ranks = normals.map((c) => c.rank).sort((a, b) => a - b);
  for (let i = 1; i < ranks.length; i++) {
    if (ranks[i] === ranks[i - 1]) return false;
  }

  const allNum = ranks.every((r) => r >= 2 && r <= 10);
  const allRoyal = ranks.every((r) => r >= 11 && r <= 13);
  if (!allNum && !allRoyal) return false;

  const span = ranks[ranks.length - 1] - ranks[0] + 1;
  return span <= cards.length && cards.length <= (allRoyal ? 3 : 9);
}

function isTrisMeld(cards) {
  if (!Array.isArray(cards) || cards.length < 3 || cards.length > 4) return false;
  const jkCount = cards.filter((c) => c.rank === 0).length;
  if (jkCount > 1) return false;
  const normals = cards.filter((c) => c.rank !== 0);
  if (normals.length < 2) return false;
  const r = normals[0].rank;
  if (!normals.every((c) => c.rank === r)) return false;
  const suits = new Set(normals.map((c) => c.suit));
  return suits.size === normals.length;
}

function isMeld(cards) {
  return isSeriMeld(cards) || isTrisMeld(cards);
}

function hasSeri(player) {
  return Boolean(player && Array.isArray(player.melds) && player.melds.some((m) => isSeriMeld(m)));
}

function needSeriToClose(player) {
  return Boolean(player && player.took && !hasSeri(player));
}

function findValidMeldSets(cards) {
  const n = cards.length;
  if (n < 3) return [];
  const cands = [];
  (function gen(start, mask, chosen) {
    if (chosen.length >= 3 && isMeld(chosen)) {
      cands.push({ mask, cards: [...chosen], isSeri: isSeriMeld(chosen) });
    }
    if (chosen.length === Math.min(9, n)) return;
    for (let i = start; i < n; i++) {
      chosen.push(cards[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  })(0, 0, []);

  const results = [];
  (function pick(idx, usedMask, picked, hasS) {
    if (picked.length) results.push({ mask: usedMask, melds: [...picked], hasSeri: hasS });
    for (let i = idx; i < cands.length; i++) {
      if ((usedMask & cands[i].mask) !== 0) continue;
      picked.push(cands[i].cards);
      pick(i + 1, usedMask | cands[i].mask, picked, hasS || cands[i].isSeri);
      picked.pop();
    }
  })(0, 0, [], false);
  return results;
}

function canFormAllMelds(cards, requireSeri = true) {
  if (!cards.length || cards.length > 7) return null;
  const fullMask = (1 << cards.length) - 1;
  const sets = findValidMeldSets(cards);
  return sets.find((s) => s.mask === fullMask && (!requireSeri || s.hasSeri)) || null;
}

function findWinningWaits(hand, tableMelds, playerRef) {
  if (!Array.isArray(hand) || hand.length < 2 || hand.length > 7) return [];
  const simPlayer = {
    hand,
    melds: tableMelds || [],
    cekih: true
  };
  const ownIds = new Set([
    ...hand.map((c) => c.id),
    ...(tableMelds || []).flat().map((c) => c.id)
  ]);
  const waits = [];
  for (const s of SUITS) {
    for (let r = 2; r <= 14; r++) {
      const candId = `${rankLabel(r)}${s}`;
      if (ownIds.has(candId)) continue;
      const cand = { id: candId, rank: r, suit: s };
      if (findDiscardWin(simPlayer, cand)) {
        waits.push(cand);
      }
    }
  }
  return waits;
}

function isCekihHandValid(player) {
  if (!player || !Array.isArray(player.hand)) return false;
  if (player.hand.length < 2 || player.hand.length > 7) return false;
  return findWinningWaits(player.hand, player.melds, player).length > 0;
}

function findCekihPlans(player, lock, preferredDiscardId = null) {
  if (!player || lock || player.cekih) return [];
  const hand = player.hand;
  if (hand.length < 3 || hand.length > 8) return [];

  const allPlans = [];
  for (let i = 0; i < hand.length; i++) {
    const disc = hand[i];
    if (disc.rank === 0) continue;
    if (preferredDiscardId && disc.id !== preferredDiscardId) continue;

    const rem = hand.filter((_, idx) => idx !== i);
    if (rem.length < 2 || rem.length > 7) continue;

    const waits = findWinningWaits(rem, player.melds, player);
    if (waits.length > 0) {
      allPlans.push({
        discardCard: disc,
        autoMelds: [],
        waitingCards: waits
      });
    }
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
    if (o.rank === 0) return true;
    if (o.rank === c.rank && o.suit !== c.suit) return true;
    return o.suit === c.suit && o.rank !== c.rank && grp(o.rank) !== 0 &&
      grp(o.rank) === grp(c.rank) && Math.abs(o.rank - c.rank) <= 2;
  });
}

function findDiscardWin(p, c) {
  if (!p || !p.cekih || !c || c.rank === 0) return null;
  const hand = p.hand;
  if (hand.length < 2 || hand.length > 7) return null;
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
  if (!p || !p.cekih || !room.lastDiscard) return [];
  const prevIdx = (pIdx + 3) % 4;
  if (room.lastDiscard.byIdx !== prevIdx) return [];
  const card = room.discard.find((c) => c.id === room.lastDiscard.cardId);
  if (!card) return [];
  return findDiscardWin(p, card) ? [card.id] : [];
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
      if (rem.length >= 3 && rem.length <= 7 && canFormAllMelds(rem, needSeri)) {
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
  if (nonJk.length < 2) return false;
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
      cands.push({ mask, cards: [...chosen], isSeri: isSeriMeld(chosen), val: meldPointValue(chosen) });
    }
    if (chosen.length === Math.min(9, n)) return;
    for (let i = start; i < n; i++) {
      chosen.push(hand[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  })(0, 0, []);

  if (!cands.length) return none;

  let bestWithSeri = null;
  let bestAny = null;
  (function pick(idx, usedMask, chosen, hasS, totalVal) {
    if (chosen.length) {
      const cur = { melds: [...chosen], hasSeri: hasS, val: totalVal };
      if (!bestAny || cur.val > bestAny.val) bestAny = cur;
      if ((tableHasSeri || hasS) && (!bestWithSeri || cur.val > bestWithSeri.val)) bestWithSeri = cur;
    }
    for (let i = idx; i < cands.length; i++) {
      if ((usedMask & cands[i].mask) !== 0) continue;
      chosen.push(cands[i].cards);
      pick(i + 1, usedMask | cands[i].mask, chosen, hasS || cands[i].isSeri, totalVal + cands[i].val);
      chosen.pop();
    }
  })(0, 0, [], false, 0);

  if (bestWithSeri) return bestWithSeri;
  if (tableHasSeri && bestAny) return bestAny;
  return none;
}

function findBestMelds(hand) {
  const n = hand.length;
  if (n < 3) return [];
  const cands = [];
  (function gen(start, mask, chosen) {
    if (chosen.length >= 3 && isMeld(chosen)) {
      cands.push({ mask, cards: [...chosen], isSeri: isSeriMeld(chosen), score: meldPointValue(chosen) + chosen.length });
    }
    if (chosen.length === Math.min(9, n)) return;
    for (let i = start; i < n; i++) {
      chosen.push(hand[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  })(0, 0, []);

  let best = [];
  let bestScore = -1;
  (function pick(idx, usedMask, chosen, score) {
    if (score > bestScore) {
      bestScore = score;
      best = [...chosen];
    }
    for (let i = idx; i < cands.length; i++) {
      if ((usedMask & cands[i].mask) !== 0) continue;
      chosen.push(cands[i]);
      pick(i + 1, usedMask | cands[i].mask, chosen, score + cands[i].score + (cands[i].isSeri ? 20 : 0));
      chosen.pop();
    }
  })(0, 0, [], 0);
  return best;
}

function scoreHandAndTable(player) {
  const tableMelds = player.melds || [];
  const hand = player.hand || [];
  const tableHasSeri = tableMelds.some((m) => isSeriMeld(m));
  const arr = bestHandArrangement(hand, tableHasSeri || !player.took);
  const allMelds = [...tableMelds, ...arr.melds];
  const anySeri = tableHasSeri || arr.hasSeri;

  const usedInHand = new Set(arr.melds.flat());
  const leftover = hand.filter((c) => !usedInHand.has(c));

  if (player.took && !anySeri) {
    const allCards = [...tableMelds.flat(), ...hand];
    const minus = sumRawVal(allCards);
    return {
      pts: -minus,
      hasSeri: false,
      meldPts: 0,
      leftoverMinus: minus
    };
  }

  const meldPts = allMelds.reduce((t, m) => t + meldPointValue(m), 0);
  const leftoverMinus = sumRawVal(leftover);
  return {
    pts: meldPts - leftoverMinus,
    hasSeri: true,
    meldPts,
    leftoverMinus
  };
}

function findBotTake(p, discard, playerHasSeri) {
  const hand = Array.isArray(p) ? p : (p && p.hand);
  if (!Array.isArray(hand) || !Array.isArray(discard) || !discard.length) return null;
  const maxDepth = Math.min(discard.length, 6);
  for (let d = 1; d <= maxDepth; d++) {
    const slice = discard.slice(discard.length - d);
    const target = slice[0];
    if (target.rank === 0) continue;
    const above = slice.slice(1);
    const n = hand.length;
    for (let mask = 0; mask < (1 << n); mask++) {
      const pick = [];
      for (let i = 0; i < n; i++) if ((mask & (1 << i)) !== 0) pick.push(hand[i]);
      if (!validHandForDiscardTake(pick)) continue;
      const resolved = resolveTakeMeld(target, pick, above, playerHasSeri, null);
      if (resolved) {
        const usedHandIds = pick.map((c) => c.id);
        return {
          depth: d,
          handIds: usedHandIds,
          usedHandIds,
          discardIds: resolved.subIds,
          meld: resolved.meld,
          isSeri: resolved.isSeri,
          res: resolved
        };
      }
    }
  }
  return null;
}

function cardSynergy(card, hand) {
  if (!card || card.rank === 0) return 99;
  const grp = (r) => (r >= 2 && r <= 10 ? 1 : r >= 11 && r <= 13 ? 2 : 0);
  let syn = 0;
  for (const o of hand) {
    if (o === card || o.rank === 0) continue;
    if (o.rank === card.rank) syn += 3;
    if (o.suit === card.suit && grp(o.rank) !== 0 && grp(o.rank) === grp(card.rank)) {
      const d = Math.abs(o.rank - card.rank);
      if (d === 1) syn += 4;
      else if (d === 2) syn += 2;
    }
  }
  return syn;
}

function bestBotDiscard(hand, player) {
  if (!hand || !hand.length) return null;
  const nonJk = hand.filter((c) => c.rank !== 0);
  const pool = nonJk.length ? nonJk : hand;
  const bestMelds = findBestMelds(hand);
  const inMeld = new Set(bestMelds.flatMap((m) => m.cards.map((c) => c.id)));
  const candidates = pool.filter((c) => !inMeld.has(c.id));
  const list = candidates.length ? candidates : pool;
  list.sort((a, b) => {
    const sa = cardSynergy(a, hand);
    const sb = cardSynergy(b, hand);
    if (sa !== sb) return sa - sb;
    return cardBaseVal(b.rank) - cardBaseVal(a.rank);
  });
  return list[0];
}

function matchEnd(playersOrScores, targetScore = 400) {
  if (!Array.isArray(playersOrScores) || !playersOrScores.length) return null;
  const scores = playersOrScores.map((p) => (typeof p === 'number' ? p : (p && p.score) || 0));
  if (!scores.some((s) => Math.abs(s) >= targetScore)) return null;
  let champIdx = 0;
  for (let i = 1; i < scores.length; i++) {
    if (scores[i] > scores[champIdx]) champIdx = i;
  }
  return { champion: champIdx };
}

module.exports = {
  SUITS,
  NAMA_SUIT,
  rankLabel,
  formatCard,
  parseCard,
  createDeck,
  cardBaseVal,
  tutupanValue,
  deadCardPenalty,
  isSeriMeld,
  isTrisMeld,
  isMeld,
  hasSeri,
  needSeriToClose,
  canFormAllMelds,
  findWinningWaits,
  isCekihHandValid,
  findCekihPlans,
  findDiscardWin,
  getCekihSyncInfo,
  getPurpleIdsForPlayer,
  evaluatePlayerStatus,
  validHandForDiscardTake,
  resolveTakeMeld,
  scoreHandAndTable,
  findBestMelds,
  findBotTake,
  bestBotDiscard,
  matchEnd
};
