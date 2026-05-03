import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Clock, DollarSign, FileText, CircleCheck as CheckCircle, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import { COLORS, FONTS, ALL_COUNTRIES, POPULAR_COUNTRIES } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { BottomCTA } from '@/components/ui/BottomCTA';

const COUNTRY_IMAGES: Record<string, string> = {
  FR: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg?auto=compress&cs=tinysrgb&w=800',
  GB: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800',
  AE: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
  JP: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
  DEFAULT: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const DOCS_REQUIRED = [
  'Valid passport (6 months beyond stay)',
  'Completed application form',
  'Recent passport photos (2x)',
  'Proof of accommodation',
  'Return flight itinerary',
  'Bank statements (3 months)',
  'Travel insurance',
];

export default function CountryDetailScreen() {
  const { country: countryCode } = useLocalSearchParams<{ country: string }>();
  const router = useRouter();
  const { application, updateApplication } = useApplication();

  const allCountries = [...ALL_COUNTRIES, ...POPULAR_COUNTRIES];
  const country = allCountries.find(c => c.code === countryCode) || {
    code: countryCode,
    name: countryCode,
    flag: '🌍',
    visaType: 'Tourist',
    fee: 80,
    processingDays: '10-15 days',
  };

  const imageUri = COUNTRY_IMAGES[countryCode] || COUNTRY_IMAGES.DEFAULT;

  const handleApply = () => {
    updateApplication({
      flowType: 'single',
      destinationCountry: {
        code: country.code,
        name: country.name,
        flag: country.flag,
        visaType: country.visaType,
        fee: country.fee,
      },
    });
    router.push('/single/form');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroWrap}>
          <Image source={{ uri: imageUri }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.8}>
            <ChevronLeft size={22} color={COLORS.white} strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.heroContent}>
            <Text style={styles.heroFlag}>{country.flag}</Text>
            <Text style={styles.heroTitle}>{country.name}</Text>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{country.visaType} Visa</Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* Key Info Cards */}
          <View style={styles.infoRow}>
            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: COLORS.primaryLight }]}>
                <DollarSign size={18} color={COLORS.primary} strokeWidth={2} />
              </View>
              <Text style={styles.infoValue}>€{country.fee}</Text>
              <Text style={styles.infoLabel}>Visa Fee</Text>
            </View>
            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: COLORS.accentLight }]}>
                <Clock size={18} color={COLORS.warning} strokeWidth={2} />
              </View>
              <Text style={styles.infoValue} numberOfLines={1}>
                {typeof country.processingDays === 'string'
                  ? country.processingDays.replace(' working days', 'd').replace(' days', 'd')
                  : country.processingDays}
              </Text>
              <Text style={styles.infoLabel}>Processing</Text>
            </View>
            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: COLORS.successLight }]}>
                <CheckCircle size={18} color={COLORS.success} strokeWidth={2} />
              </View>
              <Text style={styles.infoValue}>90 days</Text>
              <Text style={styles.infoLabel}>Max Stay</Text>
            </View>
          </View>

          {/* Important Notice */}
          <View style={styles.noticeBanner}>
            <AlertTriangle size={16} color={COLORS.warning} strokeWidth={2} />
            <Text style={styles.noticeText}>
              Apply at least 3 weeks before your travel date. Processing times may vary during peak season.
            </Text>
          </View>

          {/* Documents Required */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <FileText size={18} color={COLORS.neutral700} strokeWidth={2} />
              <Text style={styles.sectionTitle}>Documents Required</Text>
            </View>
            {DOCS_REQUIRED.map((doc, i) => (
              <View key={i} style={styles.docItem}>
                <View style={styles.docDot} />
                <Text style={styles.docText}>{doc}</Text>
              </View>
            ))}
          </View>

          {/* Steps */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Application Process</Text>
            {['Fill out application form', 'Book consulate appointment', 'Verify contact info', 'Submit & pay online'].map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{i + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomCTA
        label={`Apply for ${country.name} Visa`}
        onPress={handleApply}
        hint={`Service fee €25 + Visa fee €${country.fee}`}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  heroWrap: { height: 260, position: 'relative' },
  heroImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,30,0.5)' },
  backBtn: {
    position: 'absolute', top: 52, left: 16,
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroContent: { position: 'absolute', bottom: 24, left: 20 },
  heroFlag: { fontSize: 28, marginBottom: 6 },
  heroTitle: { fontFamily: FONTS.bold, fontSize: 28, color: COLORS.white, marginBottom: 8 },
  heroBadge: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  heroBadgeText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.white },
  content: { padding: 20 },
  infoRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  infoCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: 14, padding: 14, alignItems: 'center', shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  infoIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  infoValue: { fontFamily: FONTS.bold, fontSize: 14, color: COLORS.neutral800, marginBottom: 2 },
  infoLabel: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral500 },
  noticeBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: COLORS.warningLight, borderRadius: 12, padding: 14, marginBottom: 20, borderLeftWidth: 3, borderLeftColor: COLORS.warning },
  noticeText: { flex: 1, fontFamily: FONTS.regular, fontSize: 13, color: COLORS.warning, lineHeight: 19 },
  section: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12 },
  docItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, gap: 10 },
  docDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginTop: 7 },
  docText: { flex: 1, fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700, lineHeight: 20 },
  stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 12 },
  stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { fontFamily: FONTS.bold, fontSize: 13, color: COLORS.primary },
  stepText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700 },
});
