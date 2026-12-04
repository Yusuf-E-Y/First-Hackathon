import type { ActionType, AlgorithmMeta } from '../types';
import {
  bubbleSteps,
  cocktailSteps,
  combSteps,
  gnomeSteps,
  heapSteps,
  insertionSteps,
  mergeSteps,
  quickSteps,
  selectionSteps,
  shellSteps,
} from './solvers';

const adj: ActionType[] = ['SWAP', 'PASS'];
const sel: ActionType[] = ['SELECT', 'SWAP', 'PASS'];
const mix: ActionType[] = ['SELECT', 'SWAP', 'PASS', 'PARTITION'];

export const ALGORITHMS: AlgorithmMeta[] = [
  // 1. Bubble Sort
  {
    id: 'bubble',
    name: '1. Bubble Sort (Baloncuk)',
    category: 1,
    categoryName: 'Komşu & Temel Takas',
    difficulty: 1,
    tagline: 'Ağır kartlar dipte kalır, hafif baloncuklar sağa yükselir.',
    rules:
      'Soldan sağa komşu iki kartı kıyasla. Soldaki büyükse takas et, değilse pas geç. Her turda en büyük kart en sağa kilitlenir.',
    bigO: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    actions: adj,
    tableMode: 'row',
    generateSteps: bubbleSteps,
  },

  // 2. Selection Sort
  {
    id: 'selection',
    name: '2. Selection Sort (Seçmeli)',
    category: 2,
    categoryName: 'Seçme & Ekleme',
    difficulty: 1,
    tagline: 'Masadaki en küçük kartı ara ve sıradaki yuvaya çek.',
    rules:
      'Sıralanmamış kartlar arasından en küçük değerli kartı seç. Onu sıradaki boş yuvayla takas et. Sol taraf sırayla kilitlenir.',
    bigO: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    actions: sel,
    tableMode: 'row',
    generateSteps: selectionSteps,
  },

  // 3. Insertion Sort
  {
    id: 'insertion',
    name: '3. Insertion Sort (Araya Ekleme)',
    category: 2,
    categoryName: 'Seçme & Ekleme',
    difficulty: 1,
    tagline: 'Krupiyenin eline yeni gelen kartı sıralı desteye sokması gibi.',
    rules:
      'Her yeni kartı soldaki sıralı bölgeye al. Kendinden büyük olan komşularla sola doğru takas ederek ait olduğu yuvaya oturt.',
    bigO: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    actions: adj,
    tableMode: 'row',
    generateSteps: insertionSteps,
  },

  // 4. Cocktail Shaker Sort
  {
    id: 'cocktail',
    name: '4. Cocktail Shaker Sort (Çalkalama)',
    category: 1,
    categoryName: 'Komşu & Temel Takas',
    difficulty: 2,
    tagline: 'Bir sağa bir sola sallanan çift yönlü baloncuk dansı.',
    rules:
      'Önce soldan sağa gidip en büyüğü sağa kilitle, sonra dönüp sağdan sola gelerek en küçüğü sola kilitle. Çift uçtan daralır.',
    bigO: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    actions: adj,
    tableMode: 'row',
    generateSteps: cocktailSteps,
  },

  // 5. Gnome Sort
  {
    id: 'gnome',
    name: '5. Gnome Sort (Bahçıvan Cüce)',
    category: 1,
    categoryName: 'Komşu & Temel Takas',
    difficulty: 1,
    tagline: 'Kart doğruysa bir adım ileri, yanlışsa takas edip bir adım geri!',
    rules:
      'Bahçıvan cüce çiçek saksılarını dizer gibi: Mevcut kart solundakinden büyükse ileri yürü. Küçükse takas et ve bir adım geri çekil.',
    bigO: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    actions: adj,
    tableMode: 'row',
    generateSteps: gnomeSteps,
  },

  // 6. Comb Sort
  {
    id: 'comb',
    name: '6. Comb Sort (Tarak)',
    category: 1,
    categoryName: 'Komşu & Temel Takas',
    difficulty: 2,
    tagline: 'Geniş dişli tarakla başla, kartları uzaktan uzağa hızla toparla.',
    rules:
      'Bubble Sort’un yavaşlığını çözer: Kartları yan yana değil, küçülen bir aralıkla (gap / 1.3) kıyaslayarak takas eder.',
    bigO: { best: 'O(n log n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    actions: adj,
    tableMode: 'row',
    generateSteps: combSteps,
  },

  // 7. Shell Sort
  {
    id: 'shell',
    name: '7. Shell Sort (Kabuk)',
    category: 2,
    categoryName: 'Seçme & Ekleme',
    difficulty: 2,
    tagline: 'Aralıklı atlamalarla Insertion Sort’u roket hızına ulaştır.',
    rules:
      'Önce 5, sonra 3, en son 1 aralıklı alt dizileri Insertion mantığıyla sırala. Deste neredeyse sıralı hale gelince tek hamlede biter.',
    bigO: { best: 'O(n log n)', average: 'O(n^1.5)', worst: 'O(n²)', space: 'O(1)' },
    actions: adj,
    tableMode: 'row',
    generateSteps: shellSteps,
  },

  // 8. Quick Sort
  {
    id: 'quick',
    name: '8. Quick Sort (Hızlı / Pivot)',
    category: 3,
    categoryName: 'Böl ve Yönet',
    difficulty: 3,
    tagline: 'Kral bir pivot seç: Küçükler sol tarafa, büyükler sağ tarafa!',
    rules:
      'Sağdaki kart pivottur. Ondan küçük kartları sola topla, bitince pivotu araya kilitle. Sağ ve sol yarıyı bağımsız çöz.',
    bigO: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    actions: mix,
    tableMode: 'row',
    generateSteps: quickSteps,
  },

  // 9. Merge Sort
  {
    id: 'merge',
    name: '9. Merge Sort (Birleştirmeli)',
    category: 3,
    categoryName: 'Böl ve Yönet',
    difficulty: 3,
    tagline: 'Desteyi böl, iki küçük destenin tepesinden minikleri çekerek birleştir.',
    rules:
      'Deste küçük parçalara ayrılır. İki sıralı alt deste birleştirilirken her zaman en küçük tepe kartı çekilip sıradaki yuvaya konur.',
    bigO: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    actions: ['INSERT', 'PASS'],
    tableMode: 'merge',
    generateSteps: mergeSteps,
  },

  // 10. Heap Sort
  {
    id: 'heap',
    name: '10. Heap Sort (Piramit / Yığın)',
    category: 3,
    categoryName: 'Böl ve Yönet',
    difficulty: 3,
    tagline: 'Maksimum piramidini kur: Tepedeki lideri alıp masanın sonuna kilitle!',
    rules:
      'Kartları ikili piramit (heap) yap. Her ebeveyn çocuklarından büyük olmalı. En tepedeki en büyük kartı sona takas et ve yığını daralt.',
    bigO: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    actions: adj,
    tableMode: 'heap',
    generateSteps: heapSteps,
  },
];

export const CATEGORIES = [
  { id: 1 as const, title: 'Komşu & Temel Takas', blurb: 'Yan yana veya aralıklı kıyasla, gerekirse takas et.' },
  { id: 2 as const, title: 'Seçme & Ekleme', blurb: 'En küçüğü seç ya da elindeki kartı doğru yuvaya kaydır.' },
  { id: 3 as const, title: 'Böl, Yönet & Piramit', blurb: 'Pivot, ikiye bölme ve piramit (heap) mimarisi.' },
];

export function getAlgorithm(id: string): AlgorithmMeta {
  const found = ALGORITHMS.find((a) => a.id === id);
  if (!found) throw new Error(`Algoritma bulunamadı: ${id}`);
  return found;
}
