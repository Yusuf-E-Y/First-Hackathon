import type { Card, EngineStep } from '../types';
import { RANK_LABEL } from './deck';

function label(card: Card): string {
  return RANK_LABEL[card.rank];
}

function base(
  action: EngineStep['action'],
  indices: number[],
  explanation: string,
  errorHint: string,
  extra: Partial<EngineStep> = {},
): EngineStep {
  return {
    action,
    indices,
    explanation,
    errorHint,
    highlights: extra.highlights ?? indices,
    sortedIndices: extra.sortedIndices ?? [],
    pivotIndex: extra.pivotIndex,
    buckets: extra.buckets,
    mergeLeft: extra.mergeLeft,
    mergeRight: extra.mergeRight,
    heapSize: extra.heapSize,
  };
}

function sortedTail(n: number, locked: number): number[] {
  const out: number[] = [];
  for (let i = n - locked; i < n; i++) out.push(i);
  return out;
}

function range(from: number, to: number): number[] {
  const out: number[] = [];
  for (let i = from; i <= to; i++) out.push(i);
  return out;
}

export function bubbleSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;
  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;
    for (let i = 0; i < n - 1 - pass; i++) {
      const locked = sortedTail(n, pass);
      if (a[i].rank > a[i + 1].rank) {
        steps.push(
          base(
            'SWAP',
            [i, i + 1],
            `${label(a[i])} kartı ${label(a[i + 1])} kartından büyük. Yan yana oldukları için takas et.`,
            'Bubble Sort’ta yalnızca yan yana duran iki kartı kıyaslayıp gerekirse takas edebilirsin.',
            { sortedIndices: locked },
          ),
        );
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      } else {
        steps.push(
          base(
            'PASS',
            [i, i + 1],
            `${label(a[i])} zaten ${label(a[i + 1])} kartından küçük veya eşit. Pas geç.`,
            'Bu iki kart doğru sırada. Takas etme, pas geç.',
            { sortedIndices: locked },
          ),
        );
      }
    }
    if (!swapped) break;
  }
  return steps;
}

export function cocktailSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  let start = 0;
  let end = a.length - 1;
  const locked: number[] = [];
  while (start < end) {
    let swapped = false;
    for (let i = start; i < end; i++) {
      if (a[i].rank > a[i + 1].rank) {
        steps.push(
          base(
            'SWAP',
            [i, i + 1],
            `İleri tarama: ${label(a[i])} > ${label(a[i + 1])}. Takas et.`,
            'Cocktail Shaker’da bu turda yalnızca yan yana kartları ileri doğru tarıyorsun.',
            { sortedIndices: [...locked] },
          ),
        );
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      } else {
        steps.push(
          base(
            'PASS',
            [i, i + 1],
            `İleri tarama: ${label(a[i])} ≤ ${label(a[i + 1])}. Pas geç.`,
            'Bu çift zaten düzgün. Pas geç.',
            { sortedIndices: [...locked] },
          ),
        );
      }
    }
    locked.push(end);
    end--;
    if (!swapped) break;
    swapped = false;
    for (let i = end; i > start; i--) {
      if (a[i - 1].rank > a[i].rank) {
        steps.push(
          base(
            'SWAP',
            [i - 1, i],
            `Geri tarama: ${label(a[i - 1])} > ${label(a[i])}. Takas et.`,
            'Şimdi tarama geriye doğru. Yalnızca bu komşu çifti işle.',
            { sortedIndices: [...locked] },
          ),
        );
        [a[i - 1], a[i]] = [a[i], a[i - 1]];
        swapped = true;
      } else {
        steps.push(
          base(
            'PASS',
            [i - 1, i],
            `Geri tarama: ${label(a[i - 1])} ≤ ${label(a[i])}. Pas geç.`,
            'Geri taramada bu çift doğru. Pas geç.',
            { sortedIndices: [...locked] },
          ),
        );
      }
    }
    locked.push(start);
    start++;
    if (!swapped) break;
  }
  return steps;
}

export function gnomeSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  let pos = 0;
  while (pos < a.length) {
    if (pos === 0 || a[pos].rank >= a[pos - 1].rank) {
      if (pos > 0) {
        steps.push(
          base(
            'PASS',
            [pos - 1, pos],
            `${label(a[pos])} solundaki ${label(a[pos - 1])} kartından küçük değil. Bir adım ileri.`,
            'Gnome Sort’ta kart yerindeyse ileri git, takas etme.',
          ),
        );
      }
      pos += 1;
    } else {
      steps.push(
        base(
          'SWAP',
          [pos - 1, pos],
          `${label(a[pos])} solundakinden küçük. Komşuyla takas edip bir adım geri çekil.`,
          'Gnome Sort yalnızca komşu takas yapar.',
        ),
      );
      [a[pos - 1], a[pos]] = [a[pos], a[pos - 1]];
      pos -= 1;
    }
  }
  return steps;
}

export function oddEvenSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;
  let sorted = false;
  let guard = 0;
  while (!sorted && guard < n * n) {
    sorted = true;
    guard += 1;
    for (let i = 1; i < n - 1; i += 2) {
      if (a[i].rank > a[i + 1].rank) {
        steps.push(
          base(
            'SWAP',
            [i, i + 1],
            `Tek fazı: ${label(a[i])} > ${label(a[i + 1])}. Takas et.`,
            'Odd-Even Sort’ta bu fazda yalnızca tek indeksten başlayan komşuları kıyasla.',
          ),
        );
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        sorted = false;
      } else {
        steps.push(
          base(
            'PASS',
            [i, i + 1],
            `Tek fazı: ${label(a[i])} ≤ ${label(a[i + 1])}. Pas geç.`,
            'Bu tek-çift çifti doğru sırada.',
          ),
        );
      }
    }
    for (let i = 0; i < n - 1; i += 2) {
      if (a[i].rank > a[i + 1].rank) {
        steps.push(
          base(
            'SWAP',
            [i, i + 1],
            `Çift fazı: ${label(a[i])} > ${label(a[i + 1])}. Takas et.`,
            'Çift fazında yalnızca çift indeksten başlayan komşuları kıyasla.',
          ),
        );
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        sorted = false;
      } else {
        steps.push(
          base(
            'PASS',
            [i, i + 1],
            `Çift fazı: ${label(a[i])} ≤ ${label(a[i + 1])}. Pas geç.`,
            'Bu çift fazı çifti doğru sırada.',
          ),
        );
      }
    }
  }
  return steps;
}

export function combSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;
  let gap = n;
  let swapped = true;
  while (gap > 1 || swapped) {
    gap = Math.floor(gap / 1.3);
    if (gap < 1) gap = 1;
    swapped = false;
    for (let i = 0; i + gap < n; i++) {
      const j = i + gap;
      if (a[i].rank > a[j].rank) {
        steps.push(
          base(
            'SWAP',
            [i, j],
            `Gap ${gap}: ${label(a[i])} > ${label(a[j])}. Uzak komşuları takas et.`,
            `Comb Sort’ta şu an boşluk ${gap}. Yalnızca ${gap} uzaklıktaki kartları kıyasla.`,
          ),
        );
        [a[i], a[j]] = [a[j], a[i]];
        swapped = true;
      } else {
        steps.push(
          base(
            'PASS',
            [i, j],
            `Gap ${gap}: ${label(a[i])} ≤ ${label(a[j])}. Pas geç.`,
            'Bu gap çifti doğru sırada.',
          ),
        );
      }
    }
  }
  return steps;
}

export function selectionSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minI = i;
    for (let j = i + 1; j < n; j++) {
      if (a[j].rank < a[minI].rank) minI = j;
    }
    const locked = range(0, i - 1);
    steps.push(
      base(
        'SELECT',
        [minI],
        `Kalan destede en küçük kart ${label(a[minI])}. Onu seç.`,
        'Selection Sort’ta her turda sıradaki en küçük kartı seçmelisin.',
        { highlights: range(i, n - 1), sortedIndices: locked },
      ),
    );
    if (minI !== i) {
      steps.push(
        base(
          'SWAP',
          [i, minI],
          `${label(a[minI])} kartını ${i + 1}. yuvaya takas et.`,
          'Seçtiğin en küçük kartı sıradaki boş yuvayla takas et.',
          { sortedIndices: locked },
        ),
      );
      [a[i], a[minI]] = [a[minI], a[i]];
    } else {
      steps.push(
        base(
          'PASS',
          [i, i],
          `${label(a[i])} zaten doğru yuvada. Pas geç.`,
          'En küçük kart zaten yerinde, takas etme.',
          { sortedIndices: locked, highlights: [i] },
        ),
      );
    }
  }
  return steps;
}

export function doubleSelectionSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  let left = 0;
  let right = a.length - 1;
  while (left < right) {
    let minI = left;
    let maxI = left;
    for (let i = left; i <= right; i++) {
      if (a[i].rank < a[minI].rank) minI = i;
      if (a[i].rank > a[maxI].rank) maxI = i;
    }
    const locked = [...range(0, left - 1), ...range(right + 1, a.length - 1)];
    steps.push(
      base(
        'SELECT',
        [minI],
        `Bu aralıkta en küçük ${label(a[minI])}. Önce onu seç.`,
        'Double Selection’da önce minimumu, sonra maksimumu seçersin.',
        { highlights: range(left, right), sortedIndices: locked },
      ),
    );
    if (minI !== left) {
      if (maxI === left) maxI = minI;
      steps.push(
        base(
          'SWAP',
          [left, minI],
          `Minimumu sol uca (${left + 1}. yuva) takas et.`,
          'Minimum kart sol kenara gitmeli.',
          { sortedIndices: locked },
        ),
      );
      [a[left], a[minI]] = [a[minI], a[left]];
    } else {
      steps.push(
        base(
          'PASS',
          [left],
          'Minimum zaten sol uçta. Pas geç.',
          'Minimum yerinde.',
          { highlights: [left], sortedIndices: locked },
        ),
      );
    }
    if (a[maxI].rank !== Math.max(...a.slice(left, right + 1).map((c) => c.rank))) {
      maxI = left;
      for (let i = left; i <= right; i++) {
        if (a[i].rank > a[maxI].rank) maxI = i;
      }
    }
    steps.push(
      base(
        'SELECT',
        [maxI],
        `Aynı aralıkta en büyük ${label(a[maxI])}. Onu seç.`,
        'Şimdi maksimum kartı seç.',
        { highlights: range(left, right), sortedIndices: locked },
      ),
    );
    if (maxI !== right) {
      steps.push(
        base(
          'SWAP',
          [maxI, right],
          `Maksimumu sağ uca takas et.`,
          'Maksimum kart sağ kenara gitmeli.',
          { sortedIndices: locked },
        ),
      );
      [a[maxI], a[right]] = [a[right], a[maxI]];
    } else {
      steps.push(
        base(
          'PASS',
          [right],
          'Maksimum zaten sağ uçta. Pas geç.',
          'Maksimum yerinde.',
          { highlights: [right], sortedIndices: locked },
        ),
      );
    }
    left += 1;
    right -= 1;
  }
  return steps;
}

export function insertionSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  for (let i = 1; i < a.length; i++) {
    let j = i;
    const locked = range(0, i);
    while (j > 0 && a[j - 1].rank > a[j].rank) {
      steps.push(
        base(
          'SWAP',
          [j - 1, j],
          `${label(a[j])} solundaki ${label(a[j - 1])} kartından küçük. Komşu takas ile kaydır.`,
          'Insertion Sort’ta anahtar kartı, soldaki daha büyük komşuyla takas ederek yuvasına kaydırırsın.',
          { highlights: [j - 1, j], sortedIndices: range(0, i).filter((x) => x !== j && x !== j - 1) },
        ),
      );
      [a[j - 1], a[j]] = [a[j], a[j - 1]];
      j -= 1;
    }
    if (j > 0) {
      steps.push(
        base(
          'PASS',
          [j - 1, j],
          `${label(a[j])} artık doğru yuvada. Pas geç, sonraki karta geç.`,
          'Anahtar kart yerine oturdu, takas etme.',
          { sortedIndices: locked },
        ),
      );
    } else if (i === j) {
      steps.push(
        base(
          'PASS',
          [i],
          `${label(a[i])} zaten sıralı öne uyuyor. Pas geç.`,
          'Bu kartı kaydırmana gerek yok.',
          { highlights: [i], sortedIndices: locked },
        ),
      );
    }
  }
  return steps;
}

export function binaryInsertionSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid].rank <= key.rank) {
        steps.push(
          base(
            'PASS',
            [mid, i],
            `İkili arama: ${label(a[mid])} ≤ ${label(key)}. Sağ yarıya bak.`,
            'Binary Insertion’da karşılaştırmayı ikili arama kuralına göre yap.',
            { highlights: [mid, i], sortedIndices: range(0, i - 1) },
          ),
        );
        lo = mid + 1;
      } else {
        steps.push(
          base(
            'PASS',
            [mid, i],
            `İkili arama: ${label(a[mid])} > ${label(key)}. Sol yarıya bak.`,
            'Arama yanlış yöne gidemez. Vurgulanan orta karta göre karar ver.',
            { highlights: [mid, i], sortedIndices: range(0, i - 1) },
          ),
        );
        hi = mid;
      }
    }
    if (lo !== i) {
      steps.push(
        base(
          'INSERT',
          [i, lo],
          `${label(key)} kartını ${lo + 1}. yuvaya yerleştir.`,
          'Anahtar kartı ikili aramanın bulduğu indekse sokmalısın.',
          { highlights: [i, lo], sortedIndices: range(0, i - 1) },
        ),
      );
      a.splice(i, 1);
      a.splice(lo, 0, key);
    } else {
      steps.push(
        base(
          'PASS',
          [i],
          `${label(key)} zaten doğru yerde. Pas geç.`,
          'Ekleme yerine gerek yok.',
          { highlights: [i], sortedIndices: range(0, i) },
        ),
      );
    }
  }
  return steps;
}

export function shellSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;
  const gaps = [5, 3, 1].filter((g) => g < n);
  for (const gap of gaps.length ? gaps : [1]) {
    for (let i = gap; i < n; i++) {
      let j = i;
      while (j >= gap && a[j - gap].rank > a[j].rank) {
        steps.push(
          base(
            'SWAP',
            [j - gap, j],
            `Gap ${gap}: ${label(a[j])} ile ${label(a[j - gap])} yer değiştirsin.`,
            `Shell Sort’ta şu an ${gap} aralıklı alt dizileri sıralıyorsun.`,
          ),
        );
        [a[j - gap], a[j]] = [a[j], a[j - gap]];
        j -= gap;
      }
      if (j >= gap) {
        steps.push(
          base(
            'PASS',
            [j - gap, j],
            `Gap ${gap}: ${label(a[j])} yerine oturdu. Pas geç.`,
            'Bu gap karşılaştırması takas gerektirmiyor.',
          ),
        );
      }
    }
  }
  return steps;
}

export function quickSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];

  function partition(low: number, high: number): number {
    const pivot = a[high];
    let i = low;
    steps.push(
      base(
        'SELECT',
        [high],
        `Pivot ${label(pivot)}. Sağ uçtaki bu kartı seç.`,
        'Quick Sort’ta bu turda pivot, aralığın son kartıdır.',
        { highlights: range(low, high), pivotIndex: high },
      ),
    );
    for (let j = low; j < high; j++) {
      if (a[j].rank < pivot.rank) {
        if (i !== j) {
          steps.push(
            base(
              'SWAP',
              [i, j],
              `${label(a[j])} pivotdan küçük. Duvar ile takas et.`,
              'Pivotdan küçük kartlar sola, büyükler sağa toplanır.',
              { pivotIndex: high, highlights: [i, j, high] },
            ),
          );
          [a[i], a[j]] = [a[j], a[i]];
        } else {
          steps.push(
            base(
              'PASS',
              [j, high],
              `${label(a[j])} küçük ve zaten solda. Pas geç.`,
              'Bu kart zaten pivotun sol bölgesinde.',
              { pivotIndex: high, highlights: [j, high] },
            ),
          );
        }
        i += 1;
      } else {
        steps.push(
          base(
            'PASS',
            [j, high],
            `${label(a[j])} pivotdan küçük değil. Pas geç.`,
            'Pivotdan büyük veya eşit kartları şimdilik sağda bırak.',
            { pivotIndex: high, highlights: [j, high] },
          ),
        );
      }
    }
    steps.push(
      base(
        'PARTITION',
        [i, high],
        `Pivot ${label(pivot)} kartını kalıcı yuvasına koy.`,
        'Bölme bitince pivot, küçükler ile büyüklerin arasına yerleşir.',
        { pivotIndex: high, highlights: [i, high] },
      ),
    );
    [a[i], a[high]] = [a[high], a[i]];
    return i;
  }

  function qs(low: number, high: number) {
    if (low >= high) return;
    const p = partition(low, high);
    qs(low, p - 1);
    qs(p + 1, high);
  }

  qs(0, a.length - 1);
  return steps;
}

export function mergeSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;

  function take(from: number, to: number, explanation: string, highlights: number[], left: number, right: number) {
    if (from !== to) {
      steps.push(
        base(
          'INSERT',
          [from, to],
          explanation,
          'Merge Sort’ta sıradaki yuvaya, iki destenin tepesinden küçük olanı yerleştirirsin.',
          { highlights, mergeLeft: left, mergeRight: right - 1 },
        ),
      );
      const [item] = a.splice(from, 1);
      a.splice(to, 0, item);
    } else {
      steps.push(
        base(
          'PASS',
          [to],
          explanation,
          'Bu kart zaten birleşen yuvada, pas geç.',
          { highlights, mergeLeft: left, mergeRight: right - 1 },
        ),
      );
    }
  }

  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n; left += width * 2) {
      const mid = Math.min(left + width, n);
      const right = Math.min(left + width * 2, n);
      if (mid >= right) continue;
      const leftIds = a.slice(left, mid).map((c) => c.id);
      const rightIds = a.slice(mid, right).map((c) => c.id);
      let i = 0;
      let j = 0;
      let k = left;
      while (i < leftIds.length && j < rightIds.length) {
        const leftCard = a.find((c) => c.id === leftIds[i])!;
        const rightCard = a.find((c) => c.id === rightIds[j])!;
        const leftIdx = a.findIndex((c) => c.id === leftIds[i]);
        const rightIdx = a.findIndex((c) => c.id === rightIds[j]);
        if (leftCard.rank <= rightCard.rank) {
          take(
            leftIdx,
            k,
            `Birleştirme: ${label(leftCard)} ≤ ${label(rightCard)}. Soldan ${k + 1}. yuvaya koy.`,
            [leftIdx, rightIdx],
            left,
            right,
          );
          i += 1;
        } else {
          take(
            rightIdx,
            k,
            `Birleştirme: ${label(rightCard)} < ${label(leftCard)}. Sağdan ${k + 1}. yuvaya koy.`,
            [leftIdx, rightIdx],
            left,
            right,
          );
          j += 1;
        }
        k += 1;
      }
      while (i < leftIds.length) {
        const leftIdx = a.findIndex((c) => c.id === leftIds[i]);
        take(leftIdx, k, `Sağ deste bitti. ${label(a[leftIdx])} kartını al.`, [leftIdx], left, right);
        i += 1;
        k += 1;
      }
      while (j < rightIds.length) {
        const rightIdx = a.findIndex((c) => c.id === rightIds[j]);
        take(rightIdx, k, `Sol deste bitti. ${label(a[rightIdx])} kartını al.`, [rightIdx], left, right);
        j += 1;
        k += 1;
      }
    }
  }
  return steps;
}

export function heapSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const n = a.length;

  function sift(root: number, size: number) {
    while (true) {
      const left = root * 2 + 1;
      const right = root * 2 + 2;
      let largest = root;
      if (left < size && a[left].rank > a[largest].rank) largest = left;
      if (right < size && a[right].rank > a[largest].rank) largest = right;
      if (largest === root) {
        if (left < size) {
          steps.push(
            base(
              'PASS',
              [root, left],
              `${label(a[root])} çocuklarından büyük. Yığın özelliği tamam.`,
              'Ebeveyn zaten büyükse takas etme.',
              { highlights: [root, left, right].filter((i) => i < size), heapSize: size },
            ),
          );
        }
        return;
      }
      steps.push(
        base(
          'SWAP',
          [root, largest],
          `${label(a[largest])} ebeveynden büyük. Yukarı taşınması için takas et.`,
          'Max-heap’te ebeveyn çocuklarından küçük kalamaz.',
          { heapSize: size, highlights: [root, largest] },
        ),
      );
      [a[root], a[largest]] = [a[largest], a[root]];
      root = largest;
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    sift(i, n);
  }
  for (let end = n - 1; end > 0; end--) {
    steps.push(
      base(
        'SWAP',
        [0, end],
        `Kök ${label(a[0])} en büyük. Onu ${end + 1}. yuvaya kilitle.`,
        'Heap Sort’ta kök ile son yığın kartını takas edersin.',
        { heapSize: end, sortedIndices: range(end, n - 1), highlights: [0, end] },
      ),
    );
    [a[0], a[end]] = [a[end], a[0]];
    sift(0, end);
  }
  return steps;
}

function emptyBuckets(): string[][] {
  return Array.from({ length: 10 }, () => []);
}

export function countingSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];
  const buckets = emptyBuckets();
  for (let i = 0; i < a.length; i++) {
    const digit = a[i].rank;
    buckets[digit] = [...buckets[digit], a[i].id];
    steps.push(
      base(
        'PARTITION',
        [i, digit],
        `${label(a[i])} kartını ${digit} fiş kutusuna say.`,
        'Counting Sort’ta her kart kendi değer kutusuna gider. Kartı seçip kutuya at.',
        { highlights: [i], buckets: buckets.map((b) => [...b]) },
      ),
    );
  }
  const ordered: Card[] = [];
  for (let d = 0; d <= 9; d++) {
    for (const card of a) {
      if (card.rank === d) ordered.push(card);
    }
  }
  for (let i = 0; i < ordered.length; i++) {
    const from = a.findIndex((c) => c.id === ordered[i].id);
    if (from !== i) {
      steps.push(
        base(
          'INSERT',
          [from, i],
          `Kutuları soldan topla: ${label(ordered[i])} kartı ${i + 1}. yuvaya gelsin.`,
          'Kutuları 0’dan 9’a doğru boşaltarak desteyi yeniden kur.',
          { highlights: [from, i], buckets: buckets.map((b) => [...b]) },
        ),
      );
      const [item] = a.splice(from, 1);
      a.splice(i, 0, item);
    } else {
      steps.push(
        base(
          'PASS',
          [i],
          `${label(a[i])} zaten doğru yuvada. Pas geç.`,
          'Bu kart toplanırken yerinde kalır.',
          { highlights: [i], buckets: buckets.map((b) => [...b]) },
        ),
      );
    }
  }
  return steps;
}

export function radixSteps(cards: Card[]): EngineStep[] {
  const a = [...cards];
  const steps: EngineStep[] = [];

  function pass(exp: number, title: string) {
    const buckets = emptyBuckets();
    const snapshot = [...a];
    for (let i = 0; i < snapshot.length; i++) {
      const digit = Math.floor(snapshot[i].rank / exp) % 10;
      buckets[digit] = [...buckets[digit], snapshot[i].id];
      const idx = a.findIndex((c) => c.id === snapshot[i].id);
      steps.push(
        base(
          'PARTITION',
          [idx, digit],
          `${title}: ${label(snapshot[i])} kartının basamağı ${digit}. Kutuya at.`,
          'Radix Sort’ta önce birler, sonra onlar basamağına göre kutulara ayırırsın.',
          { highlights: [idx], buckets: buckets.map((b) => [...b]) },
        ),
      );
    }
    const ordered: Card[] = [];
    for (let d = 0; d <= 9; d++) {
      for (const card of a) {
        if (Math.floor(card.rank / exp) % 10 === d) ordered.push(card);
      }
    }
    for (let i = 0; i < ordered.length; i++) {
      const from = a.findIndex((c) => c.id === ordered[i].id);
      if (from !== i) {
        steps.push(
          base(
            'INSERT',
            [from, i],
            `${title}: kutuları sırayla topla, ${label(ordered[i])} ${i + 1}. yuvaya.`,
            'Kutuları 0’dan 9’a boşalt.',
            { highlights: [from, i], buckets: buckets.map((b) => [...b]) },
          ),
        );
        const [item] = a.splice(from, 1);
        a.splice(i, 0, item);
      }
    }
  }

  pass(1, 'Birler basamağı');
  pass(10, 'Onlar basamağı');
  return steps;
}
