import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { CircleCheck as CheckCircle } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

const COUNTRY_INFO: Record<string, any> = {
  ES: { name: 'Spain', flag: '🇪🇸', processing: '~5 days', benefits: ['Fast and reliable processing', 'Processing time: ~5 days', 'Duration of stay: Up to 90 days'] },
  GR: { name: 'Greece', flag: '🇬🇷', processing: '~7 days', benefits: ['Popular destination', 'Processing time: ~7 days', 'Duration of stay: Up to 90 days'] },
  PT: { name: 'Portugal', flag: '🇵🇹', processing: '~7 days', benefits: ['Excellent experience', 'Processing time: ~7 days', 'Duration of stay: Up to 90 days'] },
  FI: { name: 'Finland', flag: '🇫🇮', processing: '~10 days', benefits: ['Nordic gateway', 'Processing time: ~10 days', 'Duration of stay: Up to 90 days'] },
};

export default function DestinationConfirmScreen() {
  const router = useRouter();
  const { country } = useLocalSearchParams<{ country: string }>();
  const info = COUNTRY_INFO[country || 'ES'] || COUNTRY_INFO.ES;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.confirmCard}>
            <View style={styles.flagCircle}>
              <Text style={styles.flag}>{info.flag}</Text>
            </View>
            <Text style={styles.countryName}>Great choice! {info.name} is a strong option</Text>
            <Text style={styles.countrySubtitle}>Why this destination</Text>

            {info.benefits.map((benefit: string, i: number) => (
              <View key={i} style={styles.benefitRow}>
                <CheckCircle size={16} color={COLORS.success} fill={COLORS.successLight} strokeWidth={2} />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/onboarding/eligibility')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Start my visa plan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  content: { padding: 24, paddingTop: 60 },
  confirmCard: { backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 32 },
  flagCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  flag: { fontSize: 40 },
  countryName: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.neutral900, marginBottom: 4, textAlign: 'center' },
  countrySubtitle: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.primary, marginBottom: 16 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  benefitText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700, flex: 1 },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
