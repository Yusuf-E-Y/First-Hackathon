import { applyStep } from './apply';
import { cloneCards, isSorted } from './deck';
import { ALGORITHMS } from './registry';
import type { Card } from '../types';

export function playPerfect(algorithmId: string, cards: Card[]): { ok: boolean; steps: number } {
  const algo = ALGORITHMS.find((a) => a.id === algorithmId);
  if (!algo) return { ok: false, steps: 0 };
  let deck = cloneCards(cards);
  const script = algo.generateSteps(deck);
  for (const step of script) {
    deck = applyStep(deck, step);
  }
  return { ok: isSorted(deck), steps: script.length };
}
