import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, Info } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { FormField } from '@/components/ui/FormField';
import { InfoBanner } from '@/components/ui/InfoBanner';

function calcDays(start: string, end: string): number {
  if (!start || !end) return 0;
  // Parse DD/MM/YYYY
  const [sd, sm, sy] = start.split('/').map(Number);
  const [ed, em, ey] = end.split('/').map(Number);
  if (!sd || !sm || !sy || !ed || !em || !ey) return 0;
  const s = new Date(sy, sm - 1, sd);
  const e = new Date(ey, em - 1, ed);
  const diff = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);
  return diff > 0 ? Math.ceil(diff) : 0;
}

const QUICK_DURATIONS = [
  { label: '1 week', days: 7 },
  { label: '2 weeks', days: 14 },
  { label: '1 month', days: 30 },
  { label: '3 months', days: 90 },
];

function addDays(dateStr: string, days: number): string {
  const today = new Date();
  today.setDate(today.getDate() + days);
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function todayStr(): string {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export default function SchengenDatesScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [startDate, setStartDate] = useState(application.tripStartDate || '');
  const [endDate, setEndDate] = useState(application.tripEndDate || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalDays = calcDays(startDate, endDate);

  const handleQuickDuration = (days: number) => {
    const start = todayStr();
    const end = addDays(start, days);
    setStartDate(start);
    setEndDate(end);
    setErrors({});
  };

  const handleContinue = () => {
    const newErrors: Record<string, string> = {};
    if (!startDate) newErrors.startDate = 'Enter your trip start date';
    if (!endDate) newErrors.endDate = 'Enter your trip end date';
    if (totalDays > 90) newErrors.endDate = 'Schengen visa allows max 90 days in any 180-day period';
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
    updateApplication({ tripStartDate: startDate, tripEndDate: endDate });
    router.push('/schengen/countries');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={2} totalSteps={12} title="Trip Dates" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Text style={styles.heading}>When are you traveling?</Text>
          <InfoBanner message="Schengen visa allows a maximum of 90 days within any 180-day period." variant="info" />

          {/* Quick Duration */}
          <Text style={styles.quickLabel}>Quick Select Duration</Text>
          <View style={styles.quickRow}>
            {QUICK_DURATIONS.map(q => (
              <TouchableOpacity
                key={q.label}
                style={styles.quickChip}
                onPress={() => handleQuickDuration(q.days)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickChipText}>{q.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <FormField
            label="Trip Start Date"
            required
            placeholder="DD/MM/YYYY"
            value={startDate}
            onChangeText={v => { setStartDate(v); setErrors(e => ({ ...e, startDate: '' })); }}
            keyboardType="numeric"
            hint="Date you first enter Schengen area"
            error={errors.startDate}
          />
          <FormField
            label="Trip End Date"
            required
            placeholder="DD/MM/YYYY"
            value={endDate}
            onChangeText={v => { setEndDate(v); setErrors(e => ({ ...e, endDate: '' })); }}
            keyboardType="numeric"
            hint="Date you leave the Schengen area"
            error={errors.endDate}
          />

          {/* Duration Display */}
          {totalDays > 0 && (
            <View style={[styles.durationCard, totalDays > 90 ? styles.durationCardError : styles.durationCardOk]}>
              <View style={styles.durationLeft}>
                <Calendar size={20} color={totalDays > 90 ? COLORS.error : COLORS.primary} strokeWidth={2} />
                <View>
                  <Text style={[styles.durationDays, { color: totalDays > 90 ? COLORS.error : COLORS.primary }]}>
                    {totalDays} days
                  </Text>
                  <Text style={styles.durationLabel}>Total trip duration</Text>
                </View>
              </View>
              <View style={[styles.durationBar, { backgroundColor: totalDays > 90 ? COLORS.errorLight : COLORS.neutral200 }]}>
                <View
                  style={[
                    styles.durationFill,
                    {
                      width: `${Math.min((totalDays / 90) * 100, 100)}%`,
                      backgroundColor: totalDays > 90 ? COLORS.error : COLORS.primary,
                    },
                  ]}
                />
              </View>
              <Text style={styles.durationLimit}>
                {totalDays > 90 ? 'Exceeds 90-day limit!' : `${90 - totalDays} days remaining of 90`}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <BottomCTA
        label="Continue"
        onPress={handleContinue}
        disabled={!startDate || !endDate}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  heading: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.neutral900, marginBottom: 16 },
  quickLabel: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700, marginBottom: 8 },
  quickRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  quickChip: { flex: 1, backgroundColor: COLORS.white, borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1.5, borderColor: COLORS.neutral200 },
  quickChipText: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.primary },
  durationCard: { borderRadius: 14, padding: 16, marginTop: 4 },
  durationCardOk: { backgroundColor: COLORS.primaryLight },
  durationCardError: { backgroundColor: COLORS.errorLight },
  durationLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  durationDays: { fontFamily: FONTS.bold, fontSize: 20 },
  durationLabel: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral600 },
  durationBar: { height: 6, borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  durationFill: { height: '100%', borderRadius: 3 },
  durationLimit: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.neutral600 },
});
