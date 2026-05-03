import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { User, Calendar, MapPin, Users, CreditCard as Edit2, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import { COLORS, FONTS, VISA_FEE, SERVICE_FEE } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';

function ReviewSection({ title, icon: Icon, onEdit, children }: any) {
  return (
    <View style={styles.reviewSection}>
      <View style={styles.reviewSectionHeader}>
        <View style={styles.reviewSectionLeft}>
          <View style={styles.reviewSectionIcon}>
            <Icon size={16} color={COLORS.primary} strokeWidth={2} />
          </View>
          <Text style={styles.reviewSectionTitle}>{title}</Text>
        </View>
        <TouchableOpacity onPress={onEdit} style={styles.editBtn} activeOpacity={0.7}>
          <Edit2 size={14} color={COLORS.primary} strokeWidth={2} />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>
      {children}
    </View>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.reviewRow}>
      <Text style={styles.reviewLabel}>{label}</Text>
      <Text style={styles.reviewValue}>{value || '—'}</Text>
    </View>
  );
}

export default function ReviewScreen() {
  const router = useRouter();
  const { application } = useApplication();
  const isSchengen = application.flowType === 'schengen';
  const nextRoute = isSchengen ? '/schengen/payment' : '/single/payment';
  const currentStep = isSchengen ? 10 : 6;
  const totalSteps = isSchengen ? 12 : 7;

  const numTravelers = application.travelers.length || 1;
  const visaFeePerPerson = application.destinationCountry?.fee || VISA_FEE;
  const totalVisaFee = visaFeePerPerson * numTravelers;
  const totalServiceFee = SERVICE_FEE * numTravelers;
  const totalAmount = totalVisaFee + totalServiceFee;

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} title="Review Application" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Destination Banner */}
          <View style={styles.destinationBanner}>
            <Text style={styles.destinationFlag}>
              {isSchengen ? '🇪🇺' : (application.destinationCountry?.flag || '🌍')}
            </Text>
            <View>
              <Text style={styles.destinationName}>
                {isSchengen ? 'Schengen Visa' : `${application.destinationCountry?.name} Visa`}
              </Text>
              <Text style={styles.destinationType}>
                {isSchengen
                  ? `Via ${application.mainDestinationCountry || 'selected embassy'}`
                  : application.destinationCountry?.visaType}
              </Text>
            </View>
          </View>

          {/* Warning */}
          <View style={styles.warningBanner}>
            <AlertTriangle size={15} color={COLORS.warning} strokeWidth={2} />
            <Text style={styles.warningText}>
              Review all details carefully. Changes after submission require a new application.
            </Text>
          </View>

          {/* Personal Info */}
          <ReviewSection title="Personal Info" icon={User} onEdit={() => router.push(isSchengen ? '/schengen/form' : '/single/form')}>
            <ReviewRow label="Full Name" value={`${application.firstName} ${application.lastName}`} />
            <ReviewRow label="Email" value={application.email} />
            <ReviewRow label="Phone" value={application.phone} />
            <ReviewRow label="Passport" value={application.passportNumber} />
            <ReviewRow label="Nationality" value={application.nationality} />
          </ReviewSection>

          {/* Travel Details */}
          <ReviewSection title="Travel Details" icon={Calendar} onEdit={() => router.push(isSchengen ? '/schengen/form' : '/single/form')}>
            <ReviewRow label="Purpose" value={application.travelPurpose} />
            <ReviewRow label="Entry Date" value={application.tripStartDate} />
            <ReviewRow label="Exit Date" value={application.tripEndDate} />
            <ReviewRow label="Accommodation" value={application.accommodationName} />
          </ReviewSection>

          {/* Appointment */}
          <ReviewSection title="Appointment" icon={MapPin} onEdit={() => router.push(isSchengen ? '/schengen/appointment' : '/single/appointment')}>
            <ReviewRow label="Date" value={application.appointmentDate} />
            <ReviewRow label="Time" value={application.appointmentTime} />
            <ReviewRow label="Location" value={application.appointmentLocation} />
          </ReviewSection>

          {/* Travelers */}
          <ReviewSection title="Travelers" icon={Users} onEdit={() => router.push(isSchengen ? '/schengen/travelers' : '/single/travelers')}>
            {application.travelers.length > 0 ? (
              application.travelers.map((t, i) => (
                <ReviewRow
                  key={t.id}
                  label={t.isPrimary ? 'Primary' : `Traveler ${i + 1}`}
                  value={`${t.firstName} ${t.lastName}`}
                />
              ))
            ) : (
              <ReviewRow label="Travelers" value="1 (applicant)" />
            )}
          </ReviewSection>

          {/* Fee Summary */}
          <View style={styles.feeSummary}>
            <Text style={styles.feeTitle}>Payment Summary</Text>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Visa fee ({numTravelers}x €{visaFeePerPerson})</Text>
              <Text style={styles.feeValue}>€{totalVisaFee}</Text>
            </View>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Service fee ({numTravelers}x €{SERVICE_FEE})</Text>
              <Text style={styles.feeValue}>€{totalServiceFee}</Text>
            </View>
            <View style={styles.feeDivider} />
            <View style={styles.feeRow}>
              <Text style={styles.feeTotalLabel}>Total</Text>
              <Text style={styles.feeTotalValue}>€{totalAmount}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <BottomCTA
        label="Confirm & Proceed to Payment"
        onPress={() => router.push(nextRoute as any)}
        hint="By continuing you agree to our Terms & Privacy Policy"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  destinationBanner: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: COLORS.primaryLight, borderRadius: 14, padding: 16, marginBottom: 12 },
  destinationFlag: { fontSize: 32 },
  destinationName: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.primary },
  destinationType: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral600, marginTop: 2 },
  warningBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: COLORS.warningLight, borderRadius: 10, padding: 12, marginBottom: 16, borderLeftWidth: 3, borderLeftColor: COLORS.warning },
  warningText: { flex: 1, fontFamily: FONTS.regular, fontSize: 12, color: COLORS.warning, lineHeight: 18 },
  reviewSection: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  reviewSectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  reviewSectionLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reviewSectionIcon: { width: 30, height: 30, borderRadius: 8, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  reviewSectionTitle: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral800 },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  editText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.primary },
  reviewRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: COLORS.neutral100 },
  reviewLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral500, flex: 1 },
  reviewValue: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral800, flex: 1, textAlign: 'right' },
  feeSummary: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  feeTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12 },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  feeLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600 },
  feeValue: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral800 },
  feeDivider: { height: 1, backgroundColor: COLORS.neutral200, marginVertical: 4 },
  feeTotalLabel: { fontFamily: FONTS.bold, fontSize: 15, color: COLORS.neutral900 },
  feeTotalValue: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.primary },
});
