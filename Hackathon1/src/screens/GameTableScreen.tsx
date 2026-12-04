import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { ChipBuckets } from '../components/ChipBuckets';
import { CoachMarks } from '../components/CoachMarks';
import { ControlBar } from '../components/ControlBar';
import { CroupierBanner } from '../components/CroupierBanner';
import { PauseModal } from '../components/PauseModal';
import { PlayingCard } from '../components/PlayingCard';
import { ResultModal } from '../components/ResultModal';
import { TopBar } from '../components/TopBar';
import { applyStep, validateMove } from '../engine/apply';
import { cloneCards, dealDeck } from '../engine/deck';
import { getAlgorithm } from '../engine/registry';
import { quickSteps } from '../engine/solvers';
import { colors } from '../theme';
import type { ActionType, Card, EngineStep } from '../types';
import { sounds } from '../utils/audio';

const ONBOARD_KEY = 'csa_onboarded_v1';
const UNDO_MAX = 3;

type Snap = { cards: Card[]; index: number };

type Props = {
  algorithmId: string;
  onExit: () => void;
};

export function GameTableScreen({ algorithmId, onExit }: Props) {
  const algo = getAlgorithm(algorithmId);
  const { width } = useWindowDimensions();

  // Responsive card dimensions (scaled nicely on mobile and desktop wrappers)
  const effectiveWidth = Math.min(width, 480);
  const cardW = Math.max(38, Math.min(54, Math.floor((effectiveWidth - 36) / 8) - 3));

  const maxRank = algo.rankCap ?? 13;
  const [seed] = useState(() => dealDeck(8, maxRank));
  const [cards, setCards] = useState<Card[]>(() => cloneCards(seed));
  const [index, setIndex] = useState(0);
  const [script, setScript] = useState<EngineStep[]>(() => algo.generateSteps(seed));
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [undos, setUndos] = useState(UNDO_MAX);
  const history = useRef<Snap[]>([]);
  const [banner, setBanner] = useState(algo.tagline);
  const [tone, setTone] = useState<'info' | 'error' | 'ok'>('info');
  const [autoPlay, setAutoPlay] = useState(false);
  const [speed, setSpeed] = useState<1 | 2 | 3>(1);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const [errorIds, setErrorIds] = useState<number[]>([]);
  const [coachOn, setCoachOn] = useState(false);
  const [coachStep, setCoachStep] = useState(0);
  const [dealNonce, setDealNonce] = useState(0);

  const stepsRef = useRef<EngineStep[]>(script);
  stepsRef.current = script;

  const initialCards = useRef<Card[]>(cloneCards(seed));

  const restart = useCallback(() => {
    sounds.cardSlide();
    const next = dealDeck(8, maxRank);
    initialCards.current = cloneCards(next);
    setScript(algo.generateSteps(next));
    setCards(next);
    setIndex(0);
    setSelected([]);
    setMoves(0);
    setMistakes(0);
    setUndos(UNDO_MAX);
    history.current = [];
    setBanner(algo.rules);
    setTone('info');
    setAutoPlay(false);
    setPaused(false);
    setDone(false);
    setErrorIds([]);
    setDealNonce((n) => n + 1);
  }, [algo, maxRank]);

  useEffect(() => {
    AsyncStorage.getItem(ONBOARD_KEY).then((v) => {
      if (!v) setCoachOn(true);
    });
  }, []);

  useEffect(() => {
    const first = script[0];
    setBanner(first ? first.explanation : algo.rules);
  }, [dealNonce, algo, script]);

  const current = stepsRef.current[index];
  const shakeX = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  const buzz = async (ok: boolean) => {
    try {
      if (ok) await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      else await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } catch {
      /* web fallback handled by sounds */
    }
  };

  const shake = () => {
    shakeX.value = withSequence(
      withTiming(-9, { duration: 45 }),
      withTiming(9, { duration: 45 }),
      withTiming(-6, { duration: 45 }),
      withTiming(0, { duration: 45 }),
    );
  };

  const finishIfSorted = (nextCards: Card[], nextIndex: number) => {
    if (nextIndex >= stepsRef.current.length) {
      setDone(true);
      setAutoPlay(false);
      setTone('ok');
      setBanner('Tebrikler! Deste başarıyla sıralandı. Verimlilik karnen masaya geliyor.');
      sounds.successFanfare();
      return true;
    }
    return false;
  };

  const applyCorrect = useCallback(
    (step: EngineStep) => {
      history.current = [...history.current, { cards: cloneCards(cards), index }].slice(-UNDO_MAX);
      const nextCards = applyStep(cards, step);
      const nextIndex = index + 1;
      setCards(nextCards);
      setIndex(nextIndex);
      setSelected([]);
      setErrorIds([]);
      setTone('info');
      const upcoming = stepsRef.current[nextIndex];
      setBanner(upcoming ? upcoming.explanation : 'Sıralama tamamlandı.');
      finishIfSorted(nextCards, nextIndex);
    },
    [cards, index],
  );

  const onAction = (action: ActionType) => {
    if (done || paused || autoPlay || coachOn) return;
    const step = stepsRef.current[index];
    if (!step) {
      setDone(true);
      return;
    }
    setMoves((m) => m + 1);
    const picks =
      selected.length > 0
        ? selected
        : step.action === 'SELECT' || step.buckets
          ? []
          : step.indices;
    const result = validateMove(step, action, picks);
    if (!result.ok) {
      setMistakes((x) => x + 1);
      setTone('error');
      setBanner(result.reason);
      setErrorIds(selected.length ? selected : step.highlights);
      shake();
      sounds.errorThud();
      void buzz(false);
      return;
    }
    void buzz(true);
    applyCorrect(step);
  };

  const onUndo = () => {
    if (autoPlay || paused || undos <= 0) return;
    const snap = history.current.pop();
    if (!snap) return;
    setUndos((u) => u - 1);
    setCards(snap.cards);
    setIndex(snap.index);
    setSelected([]);
    setDone(false);
    const step = stepsRef.current[snap.index];
    setBanner(step ? step.explanation : algo.rules);
    setTone('info');
  };

  const toggleSelect = (i: number) => {
    if (autoPlay || done || paused) return;
    setSelected((cur) => {
      if (cur.includes(i)) return cur.filter((x) => x !== i);
      if (cur.length >= 2) return [cur[1], i];
      return [...cur, i];
    });
  };

  // Croupier Hint Action
  const onHint = () => {
    const step = stepsRef.current[index];
    if (!step) return;
    sounds.cardSnap();
    setSelected(step.highlights);
    setBanner(`💡 İpucu: Bu adımda gereken eylem "${step.action === 'SWAP' ? 'Takas Et' : step.action === 'PASS' ? 'Pas Geç' : step.action === 'SELECT' ? 'Seç' : 'Yerleştir'}". Kartlar vurgulandı.`);
  };

  // Auto-play timer with dynamic speed (1x: 1050ms, 2x: 550ms, 3x: 300ms)
  useEffect(() => {
    if (!autoPlay || paused || done || coachOn) return;
    const delay = speed === 3 ? 320 : speed === 2 ? 600 : 1050;
    const t = setInterval(() => {
      const step = stepsRef.current[index];
      if (!step) {
        setDone(true);
        setAutoPlay(false);
        return;
      }
      sounds.cardSlide();
      applyCorrect(step);
    }, delay);
    return () => clearInterval(t);
  }, [autoPlay, paused, done, coachOn, index, speed, applyCorrect]);

  const cycleSpeed = () => {
    setSpeed((s) => (s === 1 ? 2 : s === 2 ? 3 : 1));
  };

  const quickMoves = useMemo(
    () => quickSteps(initialCards.current).length,
    [dealNonce],
  );
  const optimal = stepsRef.current.length;

  const highlights = current?.highlights ?? [];
  const locked = done ? cards.map((_, i) => i) : (current?.sortedIndices ?? []);
  const buckets = current?.buckets;

  const renderRow = (indices: number[]) => (
    <View style={styles.feltFringe}>
      <View style={styles.row}>
        {indices.map((i) => {
          const card = cards[i];
          if (!card) return null;
          return (
            <PlayingCard
              key={card.id}
              card={card}
              slotIndex={i}
              width={algo.tableMode === 'heap' ? Math.min(cardW, 40) : cardW}
              lifted={highlights.includes(i)}
              locked={locked.includes(i)}
              selected={selected.includes(i)}
              error={errorIds.includes(i)}
              pivot={current?.pivotIndex === i}
              onPress={() => toggleSelect(i)}
            />
          );
        })}
      </View>
    </View>
  );

  const heapRows = () => {
    const rows: number[][] = [];
    let i = 0;
    let w = 1;
    const size = current?.heapSize ?? cards.length;
    while (i < cards.length) {
      const slice: number[] = [];
      for (let k = 0; k < w && i < cards.length; k += 1, i += 1) slice.push(i);
      rows.push(slice);
      w *= 2;
    }
    return (
      <View style={styles.heap}>
        {rows.map((r, ri) => (
          <View key={ri} style={[styles.heapRow, ri === 0 && { opacity: size === 0 ? 0.4 : 1 }]}>
            {renderRow(r)}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.flex}>
      <TopBar
        name={algo.name}
        moves={moves}
        mistakes={mistakes}
        autoPlay={autoPlay}
        speed={speed}
        onToggleAuto={() => {
          if (done) return;
          setAutoPlay((v) => !v);
          setTone('info');
          setBanner(
            autoPlay
              ? 'Sıra sende. Vurgulanan iskambil kuralını oyna.'
              : 'Krupiye masayı adım adım çözüyor. Dilediğin an durdurup sırayı devralabilirsin.',
          );
        }}
        onCycleSpeed={cycleSpeed}
        onPause={() => {
          setPaused(true);
          setAutoPlay(false);
        }}
        onExit={onExit}
      />

      <CroupierBanner
        text={banner}
        tone={tone}
        stepIndex={index}
        totalSteps={stepsRef.current.length}
        onHint={onHint}
      />

      <Animated.View style={[styles.table, shakeStyle]}>
        {/* Table Felt Oval Decorative Border */}
        <View style={styles.tableCenterBorder}>
          {algo.tableMode === 'heap' ? heapRows() : renderRow(cards.map((_, i) => i))}

          {algo.tableMode === 'merge' && current?.mergeLeft != null && current.mergeRight != null ? (
            <Text style={styles.mergeHint}>
              Birleşen Alt Deste: {current.mergeLeft + 1}. ile {current.mergeRight + 1}. yuva arası
            </Text>
          ) : null}

          {algo.tableMode === 'buckets' ? <ChipBuckets buckets={buckets} /> : null}
        </View>
      </Animated.View>

      <ControlBar
        actions={algo.actions}
        undoLeft={undos}
        disabled={autoPlay || paused || done || coachOn}
        onAction={onAction}
        onUndo={onUndo}
      />

      <PauseModal
        visible={paused}
        algo={algo}
        onResume={() => setPaused(false)}
        onRestart={restart}
        onLobby={onExit}
      />

      <ResultModal
        visible={done}
        moves={moves}
        mistakes={mistakes}
        optimal={optimal}
        quickMoves={quickMoves}
        onAgain={restart}
        onLobby={onExit}
      />

      <CoachMarks
        visible={coachOn}
        step={coachStep}
        onNext={() => {
          sounds.cardSlide();
          if (coachStep >= 2) {
            setCoachOn(false);
            void AsyncStorage.setItem(ONBOARD_KEY, '1');
          } else setCoachStep((s) => s + 1);
        }}
        onSkip={() => {
          sounds.cardSlide();
          setCoachOn(false);
          void AsyncStorage.setItem(ONBOARD_KEY, '1');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  table: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  tableCenterBorder: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 6,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(212,175,55,0.22)',
    backgroundColor: 'rgba(8, 32, 22, 0.45)',
  },
  feltFringe: {
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 4,
  },
  heap: {
    alignItems: 'center',
    gap: 12,
  },
  heapRow: {
    width: '100%',
  },
  mergeHint: {
    color: colors.goldSoft,
    textAlign: 'center',
    marginTop: 14,
    fontSize: 12,
    fontWeight: '700',
  },
});
