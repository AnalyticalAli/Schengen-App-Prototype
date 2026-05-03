import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';

const PASSPORTS = [
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪' },
  { code: 'GR', name: 'Greece', flag: '🇬🇷' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'US', name: 'USA', flag: '🇺🇸' },
  { code: 'GB', name: 'UK', flag: '🇬🇧' },
];

export default function TravelProfileScreen() {
  const router = useRouter();
  const [selectedPassport, setSelectedPassport] = useState<string | null>(null);
  const [tripType, setTripType] = useState<'tourism' | 'business' | null>(null);
  const [timeline, setTimeline] = useState<'flexible' | '1-2 months' | 'urgent' | null>(null);

  const handleContinue = () => {
    if (selectedPassport && tripType && timeline) {
      router.push('/onboarding/destinations');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Set your travel profile</Text>
          <Text style={styles.subtitle}>Help us personalize your visa experience</Text>

          {/* Passport Selection */}
          <Text style={styles.sectionTitle}>Passport Origin</Text>
          <View style={styles.flagGrid}>
            {PASSPORTS.map(p => (
              <TouchableOpacity
                key={p.code}
                style={[styles.flagChip, selectedPassport === p.code && styles.flagChipActive]}
                onPress={() => setSelectedPassport(p.code)}
                activeOpacity={0.8}
              >
                <Text style={styles.flagEmoji}>{p.flag}</Text>
                <Text style={[styles.flagCode, selectedPassport === p.code && styles.flagCodeActive]}>{p.code}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Trip Type */}
          <Text style={styles.sectionTitle}>Trip Type</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.toggleBtn, tripType === 'tourism' && styles.toggleBtnActive]}
              onPress={() => setTripType('tourism')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, tripType === 'tourism' && styles.toggleTextActive]}>Tourism</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, tripType === 'business' && styles.toggleBtnActive]}
              onPress={() => setTripType('business')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, tripType === 'business' && styles.toggleTextActive]}>Business</Text>
            </TouchableOpacity>
          </View>

          {/* Timeline */}
          <Text style={styles.sectionTitle}>Timeline</Text>
          <View style={styles.timelineOptions}>
            {['Flexible', '1-2 months', 'Urgent'].map((t, i) => {
              const value = t.toLowerCase() as 'flexible' | '1-2 months' | 'urgent';
              return (
                <TouchableOpacity
                  key={i}
                  style={[styles.timelineChip, timeline === value && styles.timelineChipActive]}
                  onPress={() => setTimeline(value)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.timelineText, timeline === value && styles.timelineTextActive]}>{t}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !(selectedPassport && tripType && timeline) && styles.primaryButtonDisabled]}
            onPress={handleContinue}
            disabled={!(selectedPassport && tripType && timeline)}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Show my destinations</Text>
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
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12, marginTop: 24 },
  flagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  flagChip: { width: '23%', aspectRatio: 1, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: COLORS.white },
  flagChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  flagEmoji: { fontSize: 24 },
  flagCode: { fontFamily: FONTS.semiBold, fontSize: 11, color: COLORS.neutral600 },
  flagCodeActive: { color: COLORS.primary },
  toggleRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  toggleBtn: { flex: 1, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, paddingVertical: 12, alignItems: 'center', backgroundColor: COLORS.white },
  toggleBtnActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },
  toggleText: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral600 },
  toggleTextActive: { color: COLORS.white },
  timelineOptions: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  timelineChip: { flex: 1, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, paddingVertical: 10, alignItems: 'center', backgroundColor: COLORS.white },
  timelineChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  timelineText: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.neutral600, textAlign: 'center' },
  timelineTextActive: { color: COLORS.primary },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
