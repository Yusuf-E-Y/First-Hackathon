import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

export function FeltBackground({ children }: { children: ReactNode }) {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.feltMid, colors.felt, colors.feltDeep]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'transparent', 'transparent', 'rgba(0,0,0,0.72)']}
        locations={[0, 0.18, 0.72, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.rail} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.felt },
  rail: {
    position: 'absolute',
    left: 10,
    right: 10,
    top: 10,
    bottom: 10,
    borderWidth: 2,
    borderColor: 'rgba(212,175,55,0.28)',
    borderRadius: 18,
    pointerEvents: 'none',
  },
});
