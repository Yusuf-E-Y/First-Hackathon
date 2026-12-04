import type { Card, EngineStep } from '../types';

export function applyStep(cards: Card[], step: EngineStep): Card[] {
  const next = cards.map((c) => ({ ...c }));
  const [i, j] = step.indices;
  if (step.action === 'PARTITION' && step.buckets) {
    return next;
  }
  if (step.action === 'SWAP' || step.action === 'PARTITION') {
    if (typeof i === 'number' && typeof j === 'number' && i !== j && j < next.length && i < next.length) {
      [next[i], next[j]] = [next[j], next[i]];
    }
    return next;
  }
  if (step.action === 'INSERT' && typeof i === 'number' && typeof j === 'number') {
    const [item] = next.splice(i, 1);
    next.splice(j, 0, item);
    return next;
  }
  return next;
}

export function sameIndexSet(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  const as = [...a].sort((x, y) => x - y);
  const bs = [...b].sort((x, y) => x - y);
  return as.every((v, i) => v === bs[i]);
}

export function validateMove(
  step: EngineStep,
  action: EngineStep['action'],
  selected: number[],
): { ok: true } | { ok: false; reason: string } {
  if (action !== step.action) {
    return { ok: false, reason: step.errorHint };
  }

  if (step.action === 'PASS') {
    if (selected.length === 0 || sameIndexSet(selected, step.indices)) {
      return { ok: true };
    }
    return { ok: false, reason: step.errorHint };
  }

  if (step.action === 'SELECT') {
    if (selected.length === 1 && selected[0] === step.indices[0]) {
      return { ok: true };
    }
    return { ok: false, reason: 'Doğru kartı seçmelisin. Vurgulanan bölgedeki kuralı hatırla.' };
  }

  if (step.action === 'INSERT') {
    if (selected.length === 1 && selected[0] === step.indices[1]) {
      return { ok: true };
    }
    if (sameIndexSet(selected, step.indices)) {
      return { ok: true };
    }
    return { ok: false, reason: step.errorHint };
  }

  if (step.action === 'PARTITION') {
    const cardIndex = step.indices[0];
    if (step.buckets) {
      if (selected.length === 1 && selected[0] === cardIndex) {
        return { ok: true };
      }
      return { ok: false, reason: step.errorHint };
    }
    if (sameIndexSet(selected, step.indices)) {
      return { ok: true };
    }
    return { ok: false, reason: step.errorHint };
  }

  if (step.action === 'SWAP') {
    if (sameIndexSet(selected, step.indices)) {
      return { ok: true };
    }
    return { ok: false, reason: step.errorHint };
  }

  return { ok: false, reason: step.errorHint };
}
