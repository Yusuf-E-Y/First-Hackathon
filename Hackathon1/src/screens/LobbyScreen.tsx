import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ALGORITHMS, CATEGORIES } from '../engine/registry';
import { colors } from '../theme';
import { sounds } from '../utils/audio';

type Props = {
  onPlay: (id: string) => void;
};

export function LobbyScreen({ onPlay }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  const filteredAlgos = selectedCategory
    ? ALGORITHMS.filter((a) => a.category === selectedCategory)
    : ALGORITHMS;

  const handleStart = (id: string) => {
    sounds.chipClink();
    onPlay(id);
  };

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Casino Header */}
      <View style={styles.header}>
        <View style={styles.badgeRow}>
          <Text style={styles.eyebrow}>♠ CARD SORT ACADEMY ♥</Text>
          <Pressable
            onPress={() => {
              sounds.cardSnap();
              setShowCheatSheet(true);
            }}
            style={styles.cheatSheetBtn}
          >
            <Text style={styles.cheatSheetText}>📊 Big-O Rehberi</Text>
          </Pressable>
        </View>

        <Text style={styles.title}>İskambil Masasında{'\n'}10 Sıralama Algoritması</Text>
        <Text style={styles.lead}>
          Krupiye kartları dağıtır, sen kuralı oynarsın. Her algoritmanın iskambil masasındaki mantığını yaşayarak öğren!
        </Text>
      </View>

      {/* Player Stats Card */}
      <View style={styles.playerCard}>
        <View style={styles.playerAvatar}>
          <Text style={styles.avatarIcon}>🤵</Text>
        </View>
        <View style={styles.playerInfo}>
          <Text style={styles.playerTitle}>MASA DURUMU</Text>
          <Text style={styles.playerName}>10 Seçkin Algoritma Hazır</Text>
          <Text style={styles.playerSub}>A (En Düşük) ➔ K (En Yüksek) sıralanacak</Text>
        </View>
        <View style={styles.deckCountBadge}>
          <Text style={styles.deckCountVal}>10</Text>
          <Text style={styles.deckCountLbl}>MASA</Text>
        </View>
      </View>

      {/* Category Filter Chips */}
      <View style={styles.filterWrap}>
        <Pressable
          onPress={() => {
            sounds.cardSlide();
            setSelectedCategory(null);
          }}
          style={[styles.filterChip, selectedCategory === null && styles.filterChipActive]}
        >
          <Text style={[styles.filterText, selectedCategory === null && styles.filterTextActive]}>
            Tümü (10)
          </Text>
        </Pressable>

        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => {
              sounds.cardSlide();
              setSelectedCategory(cat.id);
            }}
            style={[styles.filterChip, selectedCategory === cat.id && styles.filterChipActive]}
          >
            <Text style={[styles.filterText, selectedCategory === cat.id && styles.filterTextActive]}>
              {cat.id === 1 ? 'Komşu (4)' : cat.id === 2 ? 'Seçme & Ekleme (3)' : 'Böl & Yönet (3)'}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Algorithm List */}
      <View style={styles.list}>
        {filteredAlgos.map((algo, idx) => (
          <Pressable
            key={algo.id}
            onPress={() => handleStart(algo.id)}
            style={({ pressed }) => [styles.tile, pressed && styles.tilePressed]}
          >
            <View style={styles.tileHeader}>
              <View style={styles.nameBlock}>
                <Text style={styles.algoName}>{algo.name}</Text>
                <Text style={styles.categoryBadge}>{algo.categoryName}</Text>
              </View>
              <View style={styles.starsBlock}>
                <Text style={styles.stars}>{'★'.repeat(algo.difficulty)}{'☆'.repeat(3 - algo.difficulty)}</Text>
                <Text style={styles.diffLabel}>
                  {algo.difficulty === 1 ? 'Başlangıç' : algo.difficulty === 2 ? 'Orta' : 'İleri'}
                </Text>
              </View>
            </View>

            <Text style={styles.tagline}>{algo.tagline}</Text>

            <View style={styles.bottomRow}>
              <View style={styles.complexityPill}>
                <Text style={styles.bigOTitle}>Big-O: </Text>
                <Text style={styles.bigOVal}>Ort. {algo.bigO.average} · Bellek {algo.bigO.space}</Text>
              </View>

              <View style={styles.playAction}>
                <Text style={styles.playActionText}>Masaya Otur ➔</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      {/* Cheat Sheet Modal */}
      <Modal visible={showCheatSheet} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>10 Algoritma Big-O Karşılaştırması</Text>
              <Pressable
                onPress={() => {
                  sounds.cardSlide();
                  setShowCheatSheet(false);
                }}
                style={styles.modalCloseBtn}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </Pressable>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {ALGORITHMS.map((a, i) => (
                <View key={a.id} style={styles.cheatItem}>
                  <View style={styles.cheatItemHeader}>
                    <Text style={styles.cheatItemName}>{a.name}</Text>
                    <Text style={styles.cheatItemCat}>{a.categoryName}</Text>
                  </View>
                  <View style={styles.cheatMetrics}>
                    <Text style={styles.metricText}>En İyi: <Text style={styles.metricVal}>{a.bigO.best}</Text></Text>
                    <Text style={styles.metricText}>Ortalama: <Text style={styles.metricVal}>{a.bigO.average}</Text></Text>
                    <Text style={styles.metricText}>En Kötü: <Text style={styles.metricVal}>{a.bigO.worst}</Text></Text>
                    <Text style={styles.metricText}>Bellek: <Text style={styles.metricVal}>{a.bigO.space}</Text></Text>
                  </View>
                  <Text style={styles.cheatRule}>{a.rules}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Text style={styles.footerNote}>
        ♣ Deste kuralı: As (A) = 1, Papaz (K) = 13 · Hedef: Küçükten büyüğe kusursuz deste!
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  header: {
    marginBottom: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eyebrow: {
    color: colors.gold,
    letterSpacing: 2,
    fontSize: 11,
    fontWeight: '800',
  },
  cheatSheetBtn: {
    backgroundColor: 'rgba(212,175,55,0.18)',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cheatSheetText: {
    color: colors.goldSoft,
    fontSize: 11,
    fontWeight: '700',
  },
  title: {
    color: colors.ivory,
    fontSize: 26,
    fontWeight: '900',
    fontFamily: 'Georgia',
    lineHeight: 32,
  },
  lead: {
    color: colors.cream,
    marginTop: 8,
    lineHeight: 19,
    fontSize: 13,
    opacity: 0.9,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 24, 18, 0.85)',
    borderColor: 'rgba(212,175,55,0.4)',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    gap: 10,
  },
  playerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {
    fontSize: 20,
  },
  playerInfo: {
    flex: 1,
  },
  playerTitle: {
    color: colors.gold,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  playerName: {
    color: colors.ivory,
    fontSize: 14,
    fontWeight: '800',
  },
  playerSub: {
    color: colors.goldSoft,
    fontSize: 11,
    opacity: 0.85,
    marginTop: 1,
  },
  deckCountBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  deckCountVal: {
    color: colors.gold,
    fontSize: 16,
    fontWeight: '900',
  },
  deckCountLbl: {
    color: colors.ivory,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  filterWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  filterChip: {
    backgroundColor: 'rgba(8,24,18,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.3)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  filterChipActive: {
    backgroundColor: colors.gold,
    borderColor: '#FFF',
  },
  filterText: {
    color: colors.ivory,
    fontSize: 11,
    fontWeight: '700',
  },
  filterTextActive: {
    color: colors.ink,
    fontWeight: '800',
  },
  list: {
    gap: 10,
  },
  tile: {
    backgroundColor: 'rgba(10, 32, 24, 0.88)',
    borderColor: 'rgba(212,175,55,0.4)',
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 4,
  },
  tilePressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  tileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameBlock: {
    flex: 1,
    paddingRight: 8,
  },
  algoName: {
    color: colors.ivory,
    fontSize: 16,
    fontWeight: '800',
  },
  categoryBadge: {
    color: colors.goldSoft,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
    opacity: 0.85,
  },
  starsBlock: {
    alignItems: 'flex-end',
  },
  stars: {
    color: colors.gold,
    fontSize: 13,
    letterSpacing: 1,
  },
  diffLabel: {
    color: colors.goldSoft,
    fontSize: 9,
    fontWeight: '700',
    marginTop: 1,
  },
  tagline: {
    color: colors.cream,
    fontSize: 12.5,
    lineHeight: 17,
    marginTop: 6,
    marginBottom: 10,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.15)',
  },
  complexityPill: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bigOTitle: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '800',
  },
  bigOVal: {
    color: colors.ivory,
    fontSize: 11,
    fontWeight: '600',
  },
  playAction: {
    backgroundColor: colors.gold,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  playActionText: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '800',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    padding: 16,
  },
  modalContent: {
    backgroundColor: '#0F382A',
    borderColor: colors.gold,
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212,175,55,0.3)',
    paddingBottom: 8,
  },
  modalTitle: {
    color: colors.gold,
    fontSize: 16,
    fontWeight: '800',
    fontFamily: 'Georgia',
    flex: 1,
  },
  modalCloseBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gold,
  },
  modalCloseText: {
    color: colors.ivory,
    fontSize: 14,
    fontWeight: '800',
  },
  modalScroll: {
    paddingVertical: 4,
  },
  cheatItem: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.2)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  cheatItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cheatItemName: {
    color: colors.ivory,
    fontSize: 14,
    fontWeight: '800',
  },
  cheatItemCat: {
    color: colors.goldSoft,
    fontSize: 10,
    fontWeight: '700',
  },
  cheatMetrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 4,
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 6,
    borderRadius: 6,
  },
  metricText: {
    color: colors.ivory,
    fontSize: 10.5,
  },
  metricVal: {
    color: colors.gold,
    fontWeight: '800',
  },
  cheatRule: {
    color: colors.cream,
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 4,
  },
  footerNote: {
    color: colors.goldSoft,
    textAlign: 'center',
    marginTop: 18,
    fontSize: 11,
    opacity: 0.8,
  },
});
