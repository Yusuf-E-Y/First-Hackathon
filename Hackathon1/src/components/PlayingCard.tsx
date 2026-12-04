import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { isRed, RANK_LABEL, SUIT_GLYPH } from '../engine/deck';
import { colors } from '../theme';
import type { Card } from '../types';
import { sounds } from '../utils/audio';

type Props = {
  card: Card;
  width: number;
  slotIndex?: number;
  lifted?: boolean;
  locked?: boolean;
  selected?: boolean;
  error?: boolean;
  pivot?: boolean;
  onPress?: () => void;
};

export function PlayingCard({
  card,
  width,
  slotIndex,
  lifted,
  locked,
  selected,
  error,
  pivot,
  onPress,
}: Props) {
  const height = width * 1.48;
  const red = isRed(card.suit);
  const color = red ? colors.crimson : colors.ink;
  const isRoyalty = card.rank >= 11;

  const borderColor = error
    ? colors.ruby
    : selected
      ? colors.gold
      : lifted
        ? colors.goldSoft
        : locked
          ? colors.emerald
          : 'rgba(0, 0, 0, 0.16)';

  const lift = useSharedValue(0);
  const scale = useSharedValue(1);
  const glow = useSharedValue(0.12);

  useEffect(() => {
    const up = !!(lifted || selected);
    lift.value = withSpring(up ? -14 : 0, { damping: 14, stiffness: 200 });
    scale.value = withSpring(selected ? 1.08 : up ? 1.03 : 1, { damping: 12 });
    glow.value = withTiming(up ? 0.6 : 0.15, { duration: 180 });
  }, [lifted, selected, lift, scale, glow]);

  const anim = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }, { scale: scale.value }],
    shadowOpacity: glow.value,
  }));

  const handlePress = () => {
    sounds.cardSnap();
    onPress?.();
  };

  const rankText = RANK_LABEL[card.rank];
  const suitText = SUIT_GLYPH[card.suit];

  return (
    <View style={styles.container}>
      <Pressable onPress={handlePress} style={({ pressed }) => pressed && styles.pressed}>
        <Animated.View
          style={[
            styles.card,
            anim,
            {
              width,
              height,
              borderColor,
              borderWidth: selected || lifted || error ? 2.5 : 1.5,
              shadowColor: error ? colors.ruby : selected || lifted ? colors.gold : '#000',
            },
          ]}
        >
          {/* Subtle Inner Filigree Border */}
          <View style={[styles.innerFrame, { borderColor: red ? 'rgba(200,29,37,0.08)' : 'rgba(30,30,36,0.08)' }]} />

          {/* Locked status banner */}
          {locked && (
            <View style={styles.lockBadge}>
              <Text style={styles.lockIcon}>✓</Text>
            </View>
          )}

          {/* Pivot badge */}
          {pivot && (
            <View style={styles.pivotBadge}>
              <Text style={styles.pivotText}>👑 PIVOT</Text>
            </View>
          )}

          {/* Top-Left Pip */}
          <View style={styles.cornerTop}>
            <Text style={[styles.rank, { color, fontSize: Math.max(10, width * 0.26) }]}>{rankText}</Text>
            <Text style={[styles.suit, { color, fontSize: Math.max(9, width * 0.22) }]}>{suitText}</Text>
          </View>

          {/* Center Graphic */}
          <View style={styles.centerWrap}>
            <Text
              style={[
                styles.centerGlyph,
                {
                  color,
                  fontSize: Math.max(18, width * 0.44),
                  opacity: isRoyalty ? 0.95 : 0.85,
                },
              ]}
            >
              {suitText}
            </Text>
            {isRoyalty && (
              <Text style={[styles.royaltyTag, { color }]}>
                {card.rank === 11 ? 'VALE' : card.rank === 12 ? 'KIZ' : 'PAPAZ'}
              </Text>
            )}
          </View>

          {/* Bottom-Right Pip (Mirrored) */}
          <View style={styles.cornerBottom}>
            <Text style={[styles.rank, { color, fontSize: Math.max(10, width * 0.26) }]}>{rankText}</Text>
            <Text style={[styles.suit, { color, fontSize: Math.max(9, width * 0.22) }]}>{suitText}</Text>
          </View>

          {/* Golden bottom bar if locked */}
          {locked && <View style={styles.lockedBar} />}
        </Animated.View>
      </Pressable>

      {/* Slot Index on the felt table */}
      {slotIndex != null && (
        <View style={styles.slotTag}>
          <Text style={styles.slotText}>#{slotIndex + 1}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
  card: {
    backgroundColor: '#FAF7EE',
    borderRadius: 8,
    padding: 3,
    justifyContent: 'space-between',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 7,
    elevation: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  innerFrame: {
    ...StyleSheet.absoluteFill,
    margin: 2,
    borderRadius: 6,
    borderWidth: 1,
    pointerEvents: 'none',
  },
  cornerTop: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingLeft: 2,
    paddingTop: 1,
  },
  cornerBottom: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    paddingRight: 2,
    paddingBottom: 1,
    transform: [{ rotate: '180deg' }],
  },
  rank: {
    fontWeight: '900',
    fontFamily: 'Georgia',
    lineHeight: 14,
  },
  suit: {
    marginTop: -2,
    lineHeight: 12,
  },
  centerWrap: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  centerGlyph: {
    textAlign: 'center',
  },
  royaltyTag: {
    fontSize: 7,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginTop: -4,
  },
  lockedBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: colors.emerald,
  },
  lockBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.emerald,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  lockIcon: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '900',
  },
  pivotBadge: {
    position: 'absolute',
    top: -1,
    alignSelf: 'center',
    backgroundColor: colors.gold,
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 1,
    zIndex: 10,
  },
  pivotText: {
    color: colors.ink,
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  slotTag: {
    marginTop: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  slotText: {
    color: colors.goldSoft,
    fontSize: 9,
    fontWeight: '700',
    opacity: 0.85,
  },
});
