import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';

const COUNTRIES = [
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'GR', name: 'Greece', flag: '🇬🇷' },
];

export default function ExploreWhereScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const toggleCountry = (code: string) => {
    setSelected(s => s.includes(code) ? s.filter(c => c !== code) : [...s, code]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Where are you headed?</Text>
          <Text style={styles.subtitle}>Select one or more countries</Text>

          <View style={styles.grid}>
            {COUNTRIES.map(c => (
              <TouchableOpacity
                key={c.code}
                style={[styles.countryChip, selected.includes(c.code) && styles.countryChipActive]}
                onPress={() => toggleCountry(c.code)}
                activeOpacity={0.8}
              >
                <Text style={styles.countryFlag}>{c.flag}</Text>
                <Text style={[styles.countryName, selected.includes(c.code) && styles.countryNameActive]}>{c.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !selected.length && styles.primaryButtonDisabled]}
            onPress={() => selected.length && router.push('/onboarding/explore-path/purpose')}
            disabled={!selected.length}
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
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 6 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600, marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 32 },
  countryChip: { flex: 1, minWidth: '45%', backgroundColor: COLORS.white, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, padding: 12, alignItems: 'center', gap: 6 },
  countryChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  countryFlag: { fontSize: 28 },
  countryName: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.neutral700, textAlign: 'center' },
  countryNameActive: { color: COLORS.primary },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
