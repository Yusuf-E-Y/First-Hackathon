import { applyStep } from '../src/engine/apply';
import { cloneCards, isSorted } from '../src/engine/deck';
import { ALGORITHMS } from '../src/engine/registry';
import type { Card, Suit } from '../src/types';

const SUITS: Suit[] = ['spades', 'hearts', 'clubs', 'diamonds'];

function deckFrom(ranks: number[]): Card[] {
  return ranks.map((rank, i) => ({
    id: `c-${i}-${rank}`,
    rank,
    suit: SUITS[i % 4],
  }));
}

const fixtures = [
  [8, 3, 13, 1, 9, 4, 11, 6],
  [13, 12, 11, 10, 9, 8, 7, 6],
  [2, 5, 4, 9, 1, 8, 3, 7],
];
const bucketFixtures = [
  [8, 3, 1, 9, 4, 6, 2, 7],
  [9, 8, 7, 6, 5, 4, 3, 1],
  [2, 5, 4, 9, 1, 8, 3, 7],
];

let failed = 0;
for (const algo of ALGORITHMS) {
  const used = algo.rankCap === 9 ? bucketFixtures : fixtures;
  for (const ranks of used) {
    let cards = cloneCards(deckFrom(ranks));
    const steps = algo.generateSteps(cards);
    for (const step of steps) {
      cards = applyStep(cards, step);
    }
    if (!isSorted(cards)) {
      failed += 1;
      console.error(`FAIL ${algo.id} on ${ranks.join(',')}`);
    }
  }
}

if (failed) {
  console.error(`${failed} senaryo kırık`);
  process.exit(1);
}
console.log(`OK ${ALGORITHMS.length} algoritma × ${fixtures.length} deste`);
