import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';
import { InfoBanner } from '@/components/ui/InfoBanner';

const TIMELINES = [
  { label: '1-2 months from now', value: '1-2m' },
  { label: '3-6 months', value: '3-6m' },
  { label: 'Exploring options', value: 'exploring' },
];

export default function ExploreTimelineScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>When are you thinking of going?</Text>

          <InfoBanner message="You can always update your dates in your visa plan" variant="info" />

          <View style={styles.timelineOptions}>
            {TIMELINES.map(t => (
              <TouchableOpacity
                key={t.value}
                style={[styles.timelineCard, selected === t.value && styles.timelineCardActive]}
                onPress={() => setSelected(t.value)}
                activeOpacity={0.8}
              >
                <View style={[styles.timelineRadio, selected === t.value && styles.timelineRadioActive]}>
                  {selected === t.value && <View style={styles.timelineRadioDot} />}
                </View>
                <Text style={[styles.timelineLabel, selected === t.value && styles.timelineLabelActive]}>{t.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !selected && styles.primaryButtonDisabled]}
            onPress={() => selected && router.push('/onboarding/eligibility')}
            disabled={!selected}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Build my visa plan</Text>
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
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 16 },
  timelineOptions: { gap: 12, marginTop: 24, marginBottom: 32 },
  timelineCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.neutral200, padding: 16, gap: 12 },
  timelineCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  timelineRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.neutral300, alignItems: 'center', justifyContent: 'center' },
  timelineRadioActive: { borderColor: COLORS.primary },
  timelineRadioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  timelineLabel: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral700 },
  timelineLabelActive: { color: COLORS.primary },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
