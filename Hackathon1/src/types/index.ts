export type Suit = 'spades' | 'hearts' | 'clubs' | 'diamonds';

export type ActionType = 'SWAP' | 'PASS' | 'SELECT' | 'INSERT' | 'PARTITION';

export type TableMode = 'row' | 'merge' | 'heap' | 'buckets';

export interface Card {
  id: string;
  rank: number;
  suit: Suit;
}

export interface EngineStep {
  action: ActionType;
  indices: number[];
  explanation: string;
  errorHint: string;
  highlights: number[];
  sortedIndices: number[];
  pivotIndex?: number;
  buckets?: string[][];
  mergeLeft?: number;
  mergeRight?: number;
  heapSize?: number;
}

export interface AlgorithmMeta {
  id: string;
  name: string;
  category: 1 | 2 | 3;
  categoryName: string;
  difficulty: 1 | 2 | 3;
  tagline: string;
  rules: string;
  bigO: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  actions: ActionType[];
  tableMode: TableMode;
  rankCap?: number;
  generateSteps: (cards: Card[]) => EngineStep[];
}

export type ScreenName = 'lobby' | 'table';
