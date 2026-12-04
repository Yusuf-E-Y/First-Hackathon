import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

const STEPS = [
  {
    title: 'Krupiye Bandı',
    body: 'Masadaki cümle, o an hangi kuralı uygulaman gerektiğini söyler. Hata yaparsan nedenini de burada okursun.',
  },
  {
    title: 'Vurgulu Kartlar',
    body: 'Altın çerçeveli ve hafifçe kalkan kartlar işin içindeki adaylardır. Önce onları seç, sonra hamleni oyna.',
  },
  {
    title: 'Aksiyonlar',
    body: 'Alttaki Takas, Pas, Seç, Yerleştir veya Kutuya At butonları algoritmaya göre değişir. Geri Al hakkın en fazla üçtür.',
  },
];

type Props = {
  visible: boolean;
  step: number;
  onNext: () => void;
  onSkip: () => void;
};

export function CoachMarks({ visible, step, onNext, onSkip }: Props) {
  if (!visible) return null;
  const current = STEPS[step] ?? STEPS[2];
  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <View style={styles.sheet}>
        <Text style={styles.count}>{step + 1} / 3</Text>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.body}>{current.body}</Text>
        <View style={styles.row}>
          <Pressable onPress={onSkip}>
            <Text style={styles.skip}>Atla</Text>
          </Pressable>
          <Pressable style={styles.next} onPress={onNext}>
            <Text style={styles.nextText}>{step >= 2 ? 'Masaya Otur' : 'Sonraki'}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.62)',
    justifyContent: 'flex-end',
  },
  sheet: {
    margin: 16,
    marginBottom: 28,
    backgroundColor: '#163F30',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
  },
  count: { color: colors.gold, letterSpacing: 2, fontSize: 11, fontWeight: '700' },
  title: { color: colors.ivory, fontSize: 22, fontFamily: 'Georgia', marginVertical: 8 },
  body: { color: colors.cream, lineHeight: 21, fontSize: 14 },
  row: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skip: { color: colors.goldSoft, fontWeight: '700' },
  next: {
    backgroundColor: colors.gold,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  nextText: { color: colors.ink, fontWeight: '800' },
});
