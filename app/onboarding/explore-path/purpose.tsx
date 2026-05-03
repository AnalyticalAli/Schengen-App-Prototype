import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';

const PURPOSES = [
  { label: 'Write a book', emoji: '✍️' },
  { label: 'Business', emoji: '💼' },
  { label: 'Family visit', emoji: '👨‍👩‍👧' },
  { label: 'Exploring options', emoji: '🗺️' },
];

export default function ExplorePurposeScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>What's taking you there?</Text>

          <View style={styles.purposeGrid}>
            {PURPOSES.map((p, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.purposeCard, selected === p.label && styles.purposeCardActive]}
                onPress={() => setSelected(p.label)}
                activeOpacity={0.8}
              >
                <Text style={styles.purposeEmoji}>{p.emoji}</Text>
                <Text style={[styles.purposeLabel, selected === p.label && styles.purposeLabelActive]}>{p.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !selected && styles.primaryButtonDisabled]}
            onPress={() => selected && router.push('/onboarding/explore-path/timeline')}
            disabled={!selected}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  content: { padding: 24, paddingTop: 40 },
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 24 },
  purposeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32 },
  purposeCard: { flex: 1, minWidth: '45%', backgroundColor: COLORS.white, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.neutral200, padding: 16, alignItems: 'center', gap: 8 },
  purposeCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  purposeEmoji: { fontSize: 28 },
  purposeLabel: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.neutral700, textAlign: 'center' },
  purposeLabelActive: { color: COLORS.primary },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
