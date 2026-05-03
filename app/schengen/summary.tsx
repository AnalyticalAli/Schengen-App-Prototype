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
import { Star, TriangleAlert as AlertTriangle, Info, ChevronDown, CircleCheck as CheckCircle, CreditCard as Edit2 } from 'lucide-react-native';
import { COLORS, FONTS, SCHENGEN_COUNTRIES } from '@/constants/visa';
import { useApplication, SchengenCountryEntry } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';

export default function SchengenSummaryScreen() {
  const router = useRouter();
  const { application, updateApplication, computedMainDestination } = useApplication();
  const [userOverride, setUserOverride] = useState<string | null>(
    application.userOverrideMainDestination ? (application.mainDestinationCountry || null) : null
  );
  const [showOverridePicker, setShowOverridePicker] = useState(false);

  const countries = application.schengenCountries;
  const totalNights = countries.reduce((sum, c) => sum + c.nights, 0);
  const computedMain = computedMainDestination();
  const effectiveMain = userOverride
    ? countries.find(c => c.name === userOverride) || computedMain
    : computedMain;

  const visaFeePerPerson = 80;
  const serviceFee = 25;

  const handleOverrideSelect = (countryName: string) => {
    setUserOverride(countryName);
    updateApplication({
      mainDestinationCountry: countryName,
      userOverrideMainDestination: true,
    });
    setShowOverridePicker(false);
  };

  const handleResetOverride = () => {
    setUserOverride(null);
    updateApplication({
      mainDestinationCountry: computedMain?.name || null,
      userOverrideMainDestination: false,
    });
  };

  const handleContinue = () => {
    if (effectiveMain) {
      updateApplication({ mainDestinationCountry: effectiveMain.name });
    }
    router.push('/schengen/form');
  };

  const isUserOverrideActive = userOverride !== null;

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={4} totalSteps={12} title="Trip Summary" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Main Destination Banner */}
          <View style={styles.embassyBanner}>
            <View style={styles.embassyBannerTop}>
              <CheckCircle size={18} color={COLORS.success} strokeWidth={2} />
              <Text style={styles.embassyLabel}>Visa Processed Via</Text>
            </View>
            <View style={styles.embassyMainRow}>
              <Text style={styles.embassyFlag}>
                {SCHENGEN_COUNTRIES.find(c => c.name === effectiveMain?.name)?.flag || '🇪🇺'}
              </Text>
              <View style={styles.embassyInfo}>
                <Text style={styles.embassyCountry}>{effectiveMain?.name || 'Not determined'} Embassy</Text>
                <Text style={styles.embassyReason}>
                  {isUserOverrideActive
                    ? 'Your selection'
                    : `Longest stay · ${effectiveMain?.nights || 0} nights`}
                </Text>
              </View>
              {isUserOverrideActive && (
                <View style={styles.overrideBadge}>
                  <Edit2 size={10} color={COLORS.primary} />
                  <Text style={styles.overrideBadgeText}>Override</Text>
                </View>
              )}
            </View>

            {/* System Suggestion */}
            {computedMain && !isUserOverrideActive && (
              <View style={styles.suggestionChip}>
                <Star size={12} color={COLORS.accent} fill={COLORS.accent} strokeWidth={2} />
                <Text style={styles.suggestionChipText}>
                  Based on your trip, {computedMain.name} is recommended as your main destination
                </Text>
              </View>
            )}

            {/* Override Control */}
            <View style={styles.overrideRow}>
              <Text style={styles.overrideLabel}>
                {isUserOverrideActive ? 'Your override is active.' : 'Not what you expected?'}
              </Text>
              <TouchableOpacity
                onPress={() => isUserOverrideActive ? handleResetOverride() : setShowOverridePicker(!showOverridePicker)}
                style={styles.overrideBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.overrideBtnText}>
                  {isUserOverrideActive ? 'Reset to Suggested' : 'Change Embassy'}
                </Text>
                {!isUserOverrideActive && <ChevronDown size={14} color={COLORS.primary} />}
              </TouchableOpacity>
            </View>

            {showOverridePicker && (
              <View style={styles.overridePicker}>
                {countries.map(c => (
                  <TouchableOpacity
                    key={c.code}
                    style={styles.overrideOption}
                    onPress={() => handleOverrideSelect(c.name)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.overrideOptionFlag}>{c.flag}</Text>
                    <Text style={styles.overrideOptionName}>{c.name}</Text>
                    <Text style={styles.overrideOptionNights}>{c.nights} nights</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Countries Timeline */}
          <Text style={styles.sectionTitle}>Your Itinerary</Text>
          <View style={styles.itineraryCard}>
            {countries.map((c, i) => {
              const isMain = c.name === effectiveMain?.name;
              const isLast = i === countries.length - 1;
              return (
                <View key={c.code} style={styles.itineraryItem}>
                  <View style={styles.itineraryLeft}>
                    <View style={[styles.itineraryDot, isMain && styles.itineraryDotMain]} />
                    {!isLast && <View style={styles.itineraryLine} />}
                  </View>
                  <View style={styles.itineraryContent}>
                    <View style={styles.itineraryTop}>
                      <Text style={styles.itineraryFlag}>{c.flag}</Text>
                      <Text style={styles.itineraryCountry}>{c.name}</Text>
                      {isMain && (
                        <View style={styles.mainChip}>
                          <Star size={10} color={COLORS.accent} fill={COLORS.accent} />
                          <Text style={styles.mainChipText}>Main</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.itineraryDates}>{c.startDate} – {c.endDate}</Text>
                    <View style={[styles.nightsBar, isMain && styles.nightsBarMain]}>
                      <View
                        style={[
                          styles.nightsFill,
                          {
                            width: `${Math.min((c.nights / totalNights) * 100, 100)}%`,
                            backgroundColor: isMain ? COLORS.accent : COLORS.primary,
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.itineraryNights}>{c.nights} nights</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Summary Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{countries.length}</Text>
              <Text style={styles.statLabel}>Countries</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{totalNights}</Text>
              <Text style={styles.statLabel}>Total nights</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{90 - totalNights}</Text>
              <Text style={styles.statLabel}>Days left</Text>
            </View>
          </View>

          {/* Fee Estimate */}
          <View style={styles.feeCard}>
            <Text style={styles.feeTitle}>Estimated Fees</Text>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Schengen Visa fee</Text>
              <Text style={styles.feeValue}>€{visaFeePerPerson}</Text>
            </View>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Service fee</Text>
              <Text style={styles.feeValue}>€{serviceFee}</Text>
            </View>
            <View style={styles.feeDivider} />
            <View style={styles.feeRow}>
              <Text style={styles.feeTotalLabel}>Total per person</Text>
              <Text style={styles.feeTotalValue}>€{visaFeePerPerson + serviceFee}</Text>
            </View>
          </View>

          {/* Rules */}
          <View style={styles.rulesCard}>
            <View style={styles.rulesHeader}>
              <Info size={16} color={COLORS.primary} strokeWidth={2} />
              <Text style={styles.rulesTitle}>Schengen Rules</Text>
            </View>
            {[
              'Maximum 90 days in any 180-day period',
              'Single, double, or multiple entry options',
              'Apply up to 6 months in advance',
              'Minimum 15 days before travel date',
            ].map((rule, i) => (
              <View key={i} style={styles.ruleItem}>
                <View style={styles.ruleDot} />
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            ))}
          </View>

          {totalNights > 90 && (
            <View style={styles.warningBanner}>
              <AlertTriangle size={16} color={COLORS.error} strokeWidth={2} />
              <Text style={styles.warningText}>
                Your trip exceeds 90 nights which surpasses the Schengen limit. Please reduce your stay.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <BottomCTA
        label="Confirm & Fill Application"
        onPress={handleContinue}
        disabled={totalNights > 90}
        hint={effectiveMain ? `Visa via ${effectiveMain.name} Embassy` : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  embassyBanner: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 20, borderWidth: 2, borderColor: COLORS.primary, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 4 },
  embassyBannerTop: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  embassyLabel: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.success },
  embassyMainRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  embassyFlag: { fontSize: 28 },
  embassyInfo: { flex: 1 },
  embassyCountry: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.neutral900, marginBottom: 2 },
  embassyReason: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  overrideBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.primaryLight, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 3 },
  overrideBadgeText: { fontFamily: FONTS.medium, fontSize: 10, color: COLORS.primary },
  suggestionChip: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, backgroundColor: COLORS.accentLight, borderRadius: 10, padding: 10, marginBottom: 10 },
  suggestionChipText: { flex: 1, fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral700, lineHeight: 17 },
  overrideRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  overrideLabel: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  overrideBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  overrideBtnText: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.primary },
  overridePicker: { marginTop: 10, borderTopWidth: 1, borderTopColor: COLORS.neutral100, paddingTop: 10 },
  overrideOption: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  overrideOptionFlag: { fontSize: 18 },
  overrideOptionName: { flex: 1, fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700 },
  overrideOptionNights: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12 },
  itineraryCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  itineraryItem: { flexDirection: 'row', gap: 12, marginBottom: 4 },
  itineraryLeft: { alignItems: 'center', width: 16 },
  itineraryDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.neutral300, marginTop: 4 },
  itineraryDotMain: { backgroundColor: COLORS.accent, width: 14, height: 14, borderRadius: 7 },
  itineraryLine: { flex: 1, width: 2, backgroundColor: COLORS.neutral200, marginTop: 2 },
  itineraryContent: { flex: 1, paddingBottom: 16 },
  itineraryTop: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  itineraryFlag: { fontSize: 18 },
  itineraryCountry: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral800 },
  mainChip: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: COLORS.accentLight, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  mainChipText: { fontFamily: FONTS.medium, fontSize: 10, color: COLORS.warning },
  itineraryDates: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500, marginBottom: 6 },
  nightsBar: { height: 4, backgroundColor: COLORS.neutral100, borderRadius: 2, overflow: 'hidden', marginBottom: 3 },
  nightsBarMain: { backgroundColor: COLORS.accentLight },
  nightsFill: { height: '100%', borderRadius: 2 },
  itineraryNights: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral500 },
  statsRow: { flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, alignItems: 'center', shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  statCard: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, height: 32, backgroundColor: COLORS.neutral200 },
  statValue: { fontFamily: FONTS.bold, fontSize: 22, color: COLORS.primary },
  statLabel: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral500, marginTop: 2 },
  feeCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  feeTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12 },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  feeLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600 },
  feeValue: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral800 },
  feeDivider: { height: 1, backgroundColor: COLORS.neutral200, marginVertical: 4 },
  feeTotalLabel: { fontFamily: FONTS.bold, fontSize: 15, color: COLORS.neutral900 },
  feeTotalValue: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.primary },
  rulesCard: { backgroundColor: COLORS.primaryLight, borderRadius: 14, padding: 14, marginBottom: 16 },
  rulesHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  rulesTitle: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.primary },
  ruleItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  ruleDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: COLORS.primary, marginTop: 7 },
  ruleText: { flex: 1, fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral700, lineHeight: 18 },
  warningBanner: { flexDirection: 'row', gap: 10, backgroundColor: COLORS.errorLight, borderRadius: 12, padding: 14, borderLeftWidth: 3, borderLeftColor: COLORS.error },
  warningText: { flex: 1, fontFamily: FONTS.regular, fontSize: 13, color: COLORS.error, lineHeight: 19 },
});
