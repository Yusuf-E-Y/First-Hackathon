import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

type Props = {
  visible: boolean;
  moves: number;
  mistakes: number;
  optimal: number;
  quickMoves: number;
  onAgain: () => void;
  onLobby: () => void;
};

export function ResultModal({
  visible,
  moves,
  mistakes,
  optimal,
  quickMoves,
  onAgain,
  onLobby,
}: Props) {
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const ratio = optimal === 0 ? 1 : Math.min(1, optimal / Math.max(moves, 1));
  const pct = Math.round(ratio * 100);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.kicker}>BÖLÜM SONU</Text>
          <Text style={styles.title}>Verimlilik Karnesi</Text>
          <Text style={styles.stars}>{'★'.repeat(stars)}{'☆'.repeat(3 - stars)}</Text>
          <View style={styles.row}>
            <Stat label="Hamle" value={String(moves)} />
            <Stat label="Hata" value={String(mistakes)} />
            <Stat label="Kural hamlesi" value={String(optimal)} />
          </View>
          <Text style={styles.note}>
            Bu destede algoritmanın kitabı {optimal} hamle. Sen {moves} deneme yaptın (%{pct}{' '}
            isabet hissi). Quick Sort aynı desteyi {quickMoves} hamlede bitirirdi.
          </Text>
          <Pressable style={styles.primary} onPress={onAgain}>
            <Text style={styles.primaryText}>Yeni Deste</Text>
          </Pressable>
          <Pressable onPress={onLobby}>
            <Text style={styles.link}>Lobiye Dön</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statVal}>{value}</Text>
      <Text style={styles.statLbl}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    backgroundColor: '#123C2E',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  kicker: { color: colors.gold, letterSpacing: 3, fontSize: 11, fontWeight: '700' },
  title: { color: colors.ivory, fontSize: 22, fontFamily: 'Georgia' },
  stars: { color: colors.gold, fontSize: 28, letterSpacing: 6 },
  row: { flexDirection: 'row', gap: 16, marginVertical: 8 },
  stat: { alignItems: 'center' },
  statVal: { color: colors.goldSoft, fontSize: 22, fontWeight: '800' },
  statLbl: { color: colors.ivory, fontSize: 11, opacity: 0.8 },
  note: { color: colors.ivory, textAlign: 'center', lineHeight: 20, fontSize: 13 },
  primary: {
    backgroundColor: colors.gold,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  primaryText: { color: colors.ink, fontWeight: '800' },
  link: { color: colors.goldSoft, marginTop: 4, fontWeight: '700' },
});
