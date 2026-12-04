import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { sounds } from '../utils/audio';

type Props = {
  name: string;
  moves: number;
  mistakes: number;
  autoPlay: boolean;
  speed: number;
  onToggleAuto: () => void;
  onCycleSpeed: () => void;
  onPause: () => void;
  onExit: () => void;
};

export function TopBar({
  name,
  moves,
  mistakes,
  autoPlay,
  speed,
  onToggleAuto,
  onCycleSpeed,
  onPause,
  onExit,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.topLine}>
        <Pressable
          onPress={() => {
            sounds.cardSlide();
            onExit();
          }}
          style={styles.lobbyBtn}
        >
          <Text style={styles.lobbyText}>‹ Lobi</Text>
        </Pressable>

        <Text style={styles.algoName} numberOfLines={1}>
          {name}
        </Text>

        <Pressable
          onPress={() => {
            sounds.chipClink();
            onPause();
          }}
          style={styles.pauseBtn}
        >
          <Text style={styles.pauseIcon}>⚙</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.chipsWrap}>
          {/* Hamle Sayacı (Casino Fişi) */}
          <View style={styles.chipItem}>
            <View style={styles.chipCircle}>
              <Text style={styles.chipGlyph}>♠</Text>
            </View>
            <View>
              <Text style={styles.chipLabel}>HAMLE</Text>
              <Text style={styles.chipVal}>{moves}</Text>
            </View>
          </View>

          {/* Hata Sayacı */}
          <View style={[styles.chipItem, styles.errorChip]}>
            <View style={[styles.chipCircle, styles.rubyCircle]}>
              <Text style={styles.chipGlyph}>♦</Text>
            </View>
            <View>
              <Text style={styles.chipLabel}>HATA</Text>
              <Text style={[styles.chipVal, mistakes > 0 && { color: colors.ruby }]}>{mistakes}</Text>
            </View>
          </View>
        </View>

        <View style={styles.autoControls}>
          {autoPlay && (
            <Pressable
              onPress={() => {
                sounds.cardSnap();
                onCycleSpeed();
              }}
              style={styles.speedBadge}
            >
              <Text style={styles.speedText}>{speed}x Hız</Text>
            </Pressable>
          )}

          <Pressable
            onPress={() => {
              sounds.chipClink();
              onToggleAuto();
            }}
            style={[styles.autoPlayBtn, autoPlay && styles.autoPlayActive]}
          >
            <Text style={[styles.autoPlayText, autoPlay && styles.autoPlayActiveText]}>
              {autoPlay ? '⏸ Durdur (Sıra Bende)' : '▶ Krupiye Oynasın'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingTop: 4,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212,175,55,0.2)',
    backgroundColor: 'rgba(8, 32, 24, 0.65)',
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  lobbyBtn: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.3)',
  },
  lobbyText: {
    color: colors.goldSoft,
    fontSize: 12,
    fontWeight: '700',
  },
  algoName: {
    flex: 1,
    textAlign: 'center',
    color: colors.ivory,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pauseBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pauseIcon: {
    color: colors.gold,
    fontSize: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  chipsWrap: {
    flexDirection: 'row',
    gap: 12,
  },
  chipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  errorChip: {
    borderColor: 'rgba(230,57,70,0.5)',
  },
  chipCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rubyCircle: {
    backgroundColor: colors.ruby,
  },
  chipGlyph: {
    fontSize: 10,
    color: colors.ink,
    fontWeight: '900',
  },
  chipLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: colors.goldSoft,
    letterSpacing: 1,
  },
  chipVal: {
    fontSize: 12,
    fontWeight: '900',
    color: colors.ivory,
    lineHeight: 14,
  },
  autoControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  speedBadge: {
    backgroundColor: colors.gold,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
  },
  speedText: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: '800',
  },
  autoPlayBtn: {
    backgroundColor: 'rgba(212,175,55,0.18)',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  autoPlayActive: {
    backgroundColor: colors.emerald,
    borderColor: '#7BE0D0',
  },
  autoPlayText: {
    color: colors.goldSoft,
    fontSize: 11,
    fontWeight: '800',
  },
  autoPlayActiveText: {
    color: '#FFF',
  },
});
