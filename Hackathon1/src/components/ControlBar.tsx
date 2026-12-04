import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import type { ActionType } from '../types';
import { sounds } from '../utils/audio';

const LABELS: Record<ActionType, { title: string; subtitle: string; icon: string }> = {
  SWAP: { title: 'Takas Et', subtitle: 'İki kartı değiştir', icon: '⇄' },
  PASS: { title: 'Pas Geç', subtitle: 'Doğru sırada, ilerle', icon: '→' },
  SELECT: { title: 'Seç', subtitle: 'En küçüğü / pivotu al', icon: '☝' },
  INSERT: { title: 'Yerleştir', subtitle: 'Yuvasına kaydır', icon: '↓' },
  PARTITION: { title: 'Böl / Kutuya At', subtitle: 'Pivotu ayır', icon: '⚑' },
};

type Props = {
  actions: ActionType[];
  undoLeft: number;
  disabled?: boolean;
  onAction: (action: ActionType) => void;
  onUndo: () => void;
};

export function ControlBar({ actions, undoLeft, disabled, onAction, onUndo }: Props) {
  const handleAction = (action: ActionType) => {
    sounds.chipClink();
    onAction(action);
  };

  const handleUndo = () => {
    sounds.cardSlide();
    onUndo();
  };

  return (
    <View style={styles.container}>
      <View style={styles.actionRow}>
        {actions.map((action) => {
          const info = LABELS[action] ?? { title: action, subtitle: '', icon: '•' };
          const isPrimary = action === 'SWAP' || action === 'SELECT' || action === 'INSERT';

          return (
            <Pressable
              key={action}
              disabled={disabled}
              onPress={() => handleAction(action)}
              style={({ pressed }) => [
                styles.btn,
                isPrimary ? styles.primaryBtn : styles.secondaryBtn,
                pressed && styles.pressed,
                disabled && styles.dim,
              ]}
            >
              <Text style={[styles.btnIcon, isPrimary ? styles.primaryIcon : styles.secondaryIcon]}>
                {info.icon}
              </Text>
              <Text style={[styles.btnLabel, isPrimary ? styles.primaryLabel : styles.secondaryLabel]}>
                {info.title}
              </Text>
            </Pressable>
          );
        })}

        <Pressable
          onPress={handleUndo}
          disabled={disabled || undoLeft <= 0}
          style={({ pressed }) => [
            styles.undoBtn,
            pressed && styles.pressed,
            (disabled || undoLeft <= 0) && styles.dim,
          ]}
        >
          <Text style={styles.undoIcon}>↶</Text>
          <Text style={styles.undoText}>Geri ({undoLeft})</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingBottom: 14,
    paddingTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 4,
  },
  primaryBtn: {
    backgroundColor: colors.gold,
    borderColor: '#F0D479',
    borderWidth: 1.5,
  },
  secondaryBtn: {
    backgroundColor: '#1C4A3A',
    borderColor: colors.goldSoft,
    borderWidth: 1,
  },
  btnIcon: {
    fontSize: 16,
    fontWeight: '900',
  },
  primaryIcon: {
    color: colors.ink,
  },
  secondaryIcon: {
    color: colors.gold,
  },
  btnLabel: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  primaryLabel: {
    color: colors.ink,
  },
  secondaryLabel: {
    color: colors.ivory,
  },
  undoBtn: {
    borderWidth: 1,
    borderColor: 'rgba(248, 245, 238, 0.4)',
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  undoIcon: {
    color: colors.ivory,
    fontSize: 15,
  },
  undoText: {
    color: colors.ivory,
    fontWeight: '700',
    fontSize: 12,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  dim: {
    opacity: 0.35,
  },
});
