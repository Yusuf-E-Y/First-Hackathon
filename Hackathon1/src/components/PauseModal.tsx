import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import type { AlgorithmMeta } from '../types';

type Props = {
  visible: boolean;
  algo: AlgorithmMeta;
  onResume: () => void;
  onRestart: () => void;
  onLobby: () => void;
};

export function PauseModal({ visible, algo, onResume, onRestart, onLobby }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Masa duraklatıldı</Text>
          <Pressable style={styles.primary} onPress={onResume}>
            <Text style={styles.primaryText}>Oyuna Devam Et</Text>
          </Pressable>
          <Pressable style={styles.ghost} onPress={onRestart}>
            <Text style={styles.ghostText}>Desteyi Yeniden Dağıt</Text>
          </Pressable>
          <View style={styles.rule}>
            <Text style={styles.ruleTitle}>Kural Kartı</Text>
            <Text style={styles.ruleBody}>{algo.rules}</Text>
            <Text style={styles.bigO}>
              Big-O  ·  en iyi {algo.bigO.best}  ·  ortalama {algo.bigO.average}  ·  en kötü{' '}
              {algo.bigO.worst}  ·  bellek {algo.bigO.space}
            </Text>
          </View>
          <Pressable style={styles.leave} onPress={onLobby}>
            <Text style={styles.leaveText}>Masadan Kalk</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    backgroundColor: '#123C2E',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    gap: 10,
  },
  title: {
    color: colors.gold,
    fontSize: 20,
    fontFamily: 'Georgia',
    textAlign: 'center',
    marginBottom: 6,
  },
  primary: {
    backgroundColor: colors.gold,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  primaryText: { color: colors.ink, fontWeight: '800' },
  ghost: {
    borderColor: colors.goldSoft,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  ghostText: { color: colors.goldSoft, fontWeight: '700' },
  rule: {
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderRadius: 10,
    padding: 12,
    gap: 6,
  },
  ruleTitle: { color: colors.gold, fontWeight: '700', letterSpacing: 1 },
  ruleBody: { color: colors.ivory, lineHeight: 20, fontSize: 13 },
  bigO: { color: colors.goldSoft, fontSize: 11, marginTop: 4 },
  leave: { alignItems: 'center', padding: 8 },
  leaveText: { color: colors.ruby, fontWeight: '700' },
});
