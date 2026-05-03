import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CircleCheck as CheckCircle, Download, Share2, Hop as Home, Calendar, MapPin } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';

function generateRef() {
  return 'VIS-2026-' + Math.floor(1000 + Math.random() * 9000);
}

export default function SuccessScreen() {
  const router = useRouter();
  const { application, resetApplication } = useApplication();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const refCode = useRef(generateRef()).current;

  const isSchengen = application.flowType === 'schengen';

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 5 }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleGoHome = () => {
    resetApplication();
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Success Animation */}
        <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.iconRing}>
            <CheckCircle size={56} color={COLORS.success} strokeWidth={1.5} />
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center', width: '100%' }}>
          <Text style={styles.title}>Application Submitted!</Text>
          <Text style={styles.subtitle}>
            Your {isSchengen ? 'Schengen' : application.destinationCountry?.name} visa application has been received and is being processed.
          </Text>

          {/* Reference Card */}
          <View style={styles.refCard}>
            <Text style={styles.refLabel}>Reference Number</Text>
            <Text style={styles.refCode}>{refCode}</Text>
            <Text style={styles.refNote}>Save this number to track your application</Text>
          </View>

          {/* Details */}
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Calendar size={16} color={COLORS.primary} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Appointment</Text>
                <Text style={styles.detailValue}>
                  {application.appointmentDate || 'TBD'} at {application.appointmentTime || 'TBD'}
                </Text>
              </View>
            </View>
            <View style={styles.detailDivider} />
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <MapPin size={16} color={COLORS.primary} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{application.appointmentLocation || 'To be confirmed'}</Text>
              </View>
            </View>
          </View>

          {/* What's next */}
          <View style={styles.nextSteps}>
            <Text style={styles.nextStepsTitle}>What happens next?</Text>
            {[
              'Check your email for a confirmation',
              'Attend your biometric appointment',
              'Track status in My Applications',
              'Receive your visa decision',
            ].map((step, i) => (
              <View key={i} style={styles.nextStepRow}>
                <View style={styles.nextStepNum}>
                  <Text style={styles.nextStepNumText}>{i + 1}</Text>
                </View>
                <Text style={styles.nextStepText}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Primary: return to dashboard */}
          <TouchableOpacity style={styles.homeBtn} onPress={handleGoHome} activeOpacity={0.85}>
            <Home size={18} color={COLORS.white} strokeWidth={2} />
            <Text style={styles.homeBtnText}>Go to home</Text>
          </TouchableOpacity>

          {/* Secondary actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
              <Download size={18} color={COLORS.primary} strokeWidth={2} />
              <Text style={styles.actionBtnText}>Download</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
              <Share2 size={18} color={COLORS.primary} strokeWidth={2} />
              <Text style={styles.actionBtnText}>Share</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 40, paddingBottom: 32 },
  iconContainer: { marginBottom: 24 },
  iconRing: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.successLight, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, textAlign: 'center', marginBottom: 10 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600, textAlign: 'center', lineHeight: 22, marginBottom: 24, paddingHorizontal: 8 },
  refCard: { backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 16, width: '100%' },
  refLabel: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.primary, marginBottom: 6 },
  refCode: { fontFamily: FONTS.bold, fontSize: 22, color: COLORS.primary, letterSpacing: 1, marginBottom: 4 },
  refNote: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral500 },
  detailsCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, width: '100%', borderWidth: 1, borderColor: COLORS.neutral200 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  detailIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  detailLabel: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral500, marginBottom: 2 },
  detailValue: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral800 },
  detailDivider: { height: 1, backgroundColor: COLORS.neutral100, marginVertical: 12 },
  nextSteps: { backgroundColor: COLORS.neutral50, borderRadius: 14, padding: 16, marginBottom: 16, width: '100%' },
  nextStepsTitle: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral800, marginBottom: 12 },
  nextStepRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  nextStepNum: { width: 22, height: 22, borderRadius: 11, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  nextStepNumText: { fontFamily: FONTS.bold, fontSize: 11, color: COLORS.white },
  nextStepText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700, flex: 1 },
  actionsRow: { flexDirection: 'row', gap: 12, width: '100%', marginBottom: 28 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: COLORS.primaryLight, borderRadius: 12, paddingVertical: 12 },
  actionBtnText: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.primary },
  homeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 52,
    width: '100%',
    marginBottom: 12,
  },
  homeBtnText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
