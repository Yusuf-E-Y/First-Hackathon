import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { FeltBackground } from './src/components/FeltBackground';
import { GameTableScreen } from './src/screens/GameTableScreen';
import { LobbyScreen } from './src/screens/LobbyScreen';
import { colors } from './src/theme';
import { sounds } from './src/utils/audio';

export default function App() {
  const [table, setTable] = useState<string | null>(null);
  const [fullScreenWeb, setFullScreenWeb] = useState(false);
  const { width, height } = useWindowDimensions();

  const isDesktopWeb = Platform.OS === 'web' && width > 540 && !fullScreenWeb;

  return (
    <SafeAreaProvider>
      <View style={styles.outerContainer}>
        {/* If on desktop browser, show phone mockup container */}
        <View
          style={[
            styles.phoneWrapper,
            isDesktopWeb && {
              width: Math.min(440, width - 32),
              height: Math.min(880, height - 32),
              borderRadius: 38,
              borderWidth: 10,
              borderColor: '#1C2822',
              overflow: 'hidden',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 16 },
              shadowOpacity: 0.65,
              shadowRadius: 24,
              elevation: 20,
            },
          ]}
        >
          {/* Dynamic Island / Speaker notch for desktop mobile simulator */}
          {isDesktopWeb && (
            <View style={styles.islandNotch}>
              <View style={styles.islandCamera} />
            </View>
          )}

          <FeltBackground>
            <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
              <StatusBar style="light" />
              {table ? (
                <GameTableScreen algorithmId={table} onExit={() => setTable(null)} />
              ) : (
                <LobbyScreen onPlay={setTable} />
              )}
            </SafeAreaView>
          </FeltBackground>
        </View>

        {/* Desktop Web Toggle Controls */}
        {Platform.OS === 'web' && width > 540 && (
          <View style={styles.webControls}>
            <Pressable
              onPress={() => {
                sounds.cardSnap();
                setFullScreenWeb((v) => !v);
              }}
              style={styles.webToggleBtn}
            >
              <Text style={styles.webToggleText}>
                {fullScreenWeb ? '📱 Mobil Görünüm' : '⛶ Tam Ekran'}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#071510',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundColor: colors.feltDeep,
  },
  islandNotch: {
    position: 'absolute',
    top: 8,
    alignSelf: 'center',
    width: 100,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0A0E0C',
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  islandCamera: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1E2B25',
    alignSelf: 'flex-end',
    marginRight: 14,
  },
  webControls: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    zIndex: 1000,
  },
  webToggleBtn: {
    backgroundColor: 'rgba(212,175,55,0.22)',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  webToggleText: {
    color: colors.goldSoft,
    fontSize: 12,
    fontWeight: '700',
  },
});
