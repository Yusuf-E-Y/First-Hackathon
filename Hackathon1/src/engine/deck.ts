import type { Card, Suit } from '../types';

const SUITS: Suit[] = ['spades', 'hearts', 'clubs', 'diamonds'];

export const RANK_LABEL: Record<number, string> = {
  1: 'A',
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
};

export const SUIT_GLYPH: Record<Suit, string> = {
  spades: '♠',
  hearts: '♥',
  clubs: '♣',
  diamonds: '♦',
};

export function isRed(suit: Suit): boolean {
  return suit === 'hearts' || suit === 'diamonds';
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function dealDeck(count = 8, maxRank = 13): Card[] {
  const pool = Array.from({ length: maxRank }, (_, i) => i + 1);
  const ranks = shuffle(pool).slice(0, Math.min(count, maxRank));
  const suits = shuffle(SUITS);
  let cards = ranks.map((rank, i) => ({
    id: `${rank}-${suits[i % 4]}-${i}-${Date.now()}`,
    rank,
    suit: suits[i % 4],
  }));
  if (isSorted(cards)) {
    cards = [cards[cards.length - 1], ...cards.slice(0, -1)];
  }
  return cards;
}

export function isSorted(cards: Card[]): boolean {
  for (let i = 1; i < cards.length; i++) {
    if (cards[i - 1].rank > cards[i].rank) return false;
  }
  return true;
}

export function cloneCards(cards: Card[]): Card[] {
  return cards.map((c) => ({ ...c }));
}
