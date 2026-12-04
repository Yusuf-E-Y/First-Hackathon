import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

type Props = {
  text: string;
  tone: 'info' | 'error' | 'ok';
  stepIndex?: number;
  totalSteps?: number;
  onHint?: () => void;
};

export function CroupierBanner({ text, tone, stepIndex, totalSteps, onHint }: Props) {
  const border =
    tone === 'error' ? colors.ruby : tone === 'ok' ? colors.emerald : colors.gold;
  const avatarBg =
    tone === 'error' ? colors.ruby : tone === 'ok' ? colors.emerald : 'rgba(212,175,55,0.2)';

  return (
    <View style={[styles.wrap, { borderColor: border }]} accessibilityRole="text">
      <View style={styles.topRow}>
        <View style={styles.croupierInfo}>
          <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
            <Text style={styles.avatarEmoji}>{tone === 'error' ? '⚠️' : tone === 'ok' ? '🏆' : '🎩'}</Text>
          </View>
          <View>
            <Text style={styles.kicker}>BAŞ KRUPİYE DİYOR Kİ</Text>
            {totalSteps != null && stepIndex != null && (
              <Text style={styles.stepCounter}>
                Adım {Math.min(stepIndex + 1, totalSteps)} / {totalSteps}
              </Text>
            )}
          </View>
        </View>

        {onHint && (
          <Pressable onPress={onHint} style={styles.hintBtn}>
            <Text style={styles.hintText}>💡 İpucu</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.body}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: 14,
    marginVertical: 6,
    backgroundColor: 'rgba(8, 24, 18, 0.92)',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    minHeight: 74,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  croupierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gold,
  },
  avatarEmoji: {
    fontSize: 14,
  },
  kicker: {
    color: colors.gold,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '800',
  },
  stepCounter: {
    color: colors.goldSoft,
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.8,
  },
  hintBtn: {
    backgroundColor: 'rgba(212,175,55,0.18)',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  hintText: {
    color: colors.goldSoft,
    fontSize: 11,
    fontWeight: '700',
  },
  body: {
    color: colors.ivory,
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '500',
  },
});
