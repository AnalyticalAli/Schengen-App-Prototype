import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';

const PASSPORTS = [
  { code: 'IN', flag: '🇮🇳' },
  { code: 'PK', flag: '🇵🇰' },
  { code: 'BD', flag: '🇧🇩' },
  { code: 'US', flag: '🇺🇸' },
  { code: 'CA', flag: '🇨🇦' },
];

export default function EligibilityScreen() {
  const router = useRouter();
  const [passport, setPassport] = useState<string | null>(null);
  const [residence, setResidence] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Let's check your eligibility</Text>

          <Text style={styles.sectionTitle}>Passport</Text>
          <View style={styles.flagGrid}>
            {PASSPORTS.map(p => (
              <TouchableOpacity
                key={p.code}
                style={[styles.passportChip, passport === p.code && styles.passportChipActive]}
                onPress={() => setPassport(p.code)}
                activeOpacity={0.8}
              >
                <Text style={styles.chipFlag}>{p.flag}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Current Residence</Text>
          <View style={styles.residenceOptions}>
            {['India', 'Pakistan', 'USA', 'Canada'].map(r => (
              <TouchableOpacity
                key={r}
                style={[styles.residenceChip, residence === r && styles.residenceChipActive]}
                onPress={() => setResidence(r)}
                activeOpacity={0.8}
              >
                <Text style={[styles.residenceText, residence === r && styles.residenceTextActive]}>{r}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !(passport && residence) && styles.primaryButtonDisabled]}
            onPress={() => passport && residence && router.push('/onboarding/eligibility-result')}
            disabled={!(passport && residence)}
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
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 28 },
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral700, marginBottom: 12 },
  flagGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  passportChip: { width: 52, height: 52, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white },
  passportChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  chipFlag: { fontSize: 28 },
  residenceOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 32 },
  residenceChip: { flex: 1, minWidth: '45%', backgroundColor: COLORS.white, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, paddingVertical: 12, alignItems: 'center' },
  residenceChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  residenceText: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.neutral700 },
  residenceTextActive: { color: COLORS.primary },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
