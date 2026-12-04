import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export function ChipBuckets({ buckets }: { buckets?: string[][] }) {
  const bins = buckets ?? Array.from({ length: 10 }, () => []);
  return (
    <View style={styles.row}>
      {bins.map((bin, i) => (
        <View key={i} style={styles.chip}>
          <Text style={styles.n}>{i}</Text>
          <Text style={styles.c}>{bin.length}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    marginTop: 10,
  },
  chip: {
    width: 28,
    height: 36,
    borderRadius: 14,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  n: { color: colors.gold, fontSize: 9, fontWeight: '800' },
  c: { color: colors.ivory, fontSize: 11, fontWeight: '700' },
});
