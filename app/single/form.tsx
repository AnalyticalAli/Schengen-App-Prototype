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
import { COLORS, FONTS } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { FormField } from '@/components/ui/FormField';
import { DatePickerField, parseDMYToDate } from '@/components/ui/DatePickerField';
import { InfoBanner } from '@/components/ui/InfoBanner';

const PURPOSES = ['Tourism', 'Business', 'Medical', 'Education', 'Family Visit', 'Transit'];

type FormStep = 'personal' | 'travel' | 'accommodation';

const STEP_LABELS: Record<FormStep, string> = {
  personal: 'Personal Info',
  travel: 'Travel Details',
  accommodation: 'Accommodation',
};

const STEPS: FormStep[] = ['personal', 'travel', 'accommodation'];

export default function SingleFormScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [formStep, setFormStep] = useState<FormStep>('personal');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stepIndex = STEPS.indexOf(formStep);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (formStep === 'personal') {
      if (!application.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!application.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!application.email.trim()) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(application.email)) newErrors.email = 'Enter a valid email';
      if (!application.phone.trim()) newErrors.phone = 'Phone number is required';
      if (!application.passportNumber.trim()) newErrors.passportNumber = 'Passport number is required';
    } else if (formStep === 'travel') {
      if (!application.travelPurpose) newErrors.travelPurpose = 'Select a travel purpose';
      if (!application.tripStartDate) newErrors.tripStartDate = 'Entry date is required';
      if (!application.tripEndDate) newErrors.tripEndDate = 'Exit date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    if (formStep === 'accommodation') {
      router.push('/single/appointment');
    } else {
      setFormStep(STEPS[stepIndex + 1]);
    }
  };

  const handleBack = () => {
    if (stepIndex === 0) {
      router.back();
    } else {
      setFormStep(STEPS[stepIndex - 1]);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar
        currentStep={2}
        totalSteps={7}
        title={STEP_LABELS[formStep]}
        onBack={handleBack}
      />

      {/* Sub-step tabs */}
      <View style={styles.subStepRow}>
        {STEPS.map((s, i) => (
          <View key={s} style={styles.subStepItem}>
            <View style={[styles.subDot, stepIndex >= i ? styles.subDotActive : null]} />
            <Text style={[styles.subLabel, stepIndex >= i ? styles.subLabelActive : null]}>
              {STEP_LABELS[s]}
            </Text>
          </View>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          {formStep === 'personal' && (
            <>
              <InfoBanner message="Your details must match your passport exactly." />
              <FormField
                label="First Name"
                required
                placeholder="As shown on passport"
                value={application.firstName}
                onChangeText={v => updateApplication({ firstName: v })}
                error={errors.firstName}
              />
              <FormField
                label="Last Name"
                required
                placeholder="As shown on passport"
                value={application.lastName}
                onChangeText={v => updateApplication({ lastName: v })}
                error={errors.lastName}
              />
              <FormField
                label="Email Address"
                required
                placeholder="you@example.com"
                value={application.email}
                onChangeText={v => updateApplication({ email: v })}
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
              />
              <FormField
                label="Phone Number"
                required
                placeholder="+1 555 000 0000"
                value={application.phone}
                onChangeText={v => updateApplication({ phone: v })}
                keyboardType="phone-pad"
                error={errors.phone}
              />
              <FormField
                label="Passport Number"
                required
                placeholder="e.g. AB1234567"
                value={application.passportNumber}
                onChangeText={v => updateApplication({ passportNumber: v.toUpperCase() })}
                autoCapitalize="characters"
                error={errors.passportNumber}
              />
              <FormField
                label="Passport Expiry Date"
                placeholder="DD/MM/YYYY"
                value={application.passportExpiry}
                onChangeText={v => updateApplication({ passportExpiry: v })}
                hint="Must be valid for at least 6 months beyond your intended stay"
              />
              <FormField
                label="Date of Birth"
                placeholder="DD/MM/YYYY"
                value={application.dateOfBirth}
                onChangeText={v => updateApplication({ dateOfBirth: v })}
              />
              <FormField
                label="Nationality"
                placeholder="e.g. American"
                value={application.nationality}
                onChangeText={v => updateApplication({ nationality: v })}
              />
            </>
          )}

          {formStep === 'travel' && (
            <>
              <InfoBanner message="Travel dates determine your visa validity period." variant="info" />
              <Text style={styles.fieldLabel}>Travel Purpose <Text style={styles.required}>*</Text></Text>
              <View style={styles.purposeGrid}>
                {PURPOSES.map(p => (
                  <TouchableOpacity
                    key={p}
                    style={[styles.purposeChip, application.travelPurpose === p && styles.purposeChipActive]}
                    onPress={() => updateApplication({ travelPurpose: p })}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.purposeText, application.travelPurpose === p && styles.purposeTextActive]}>
                      {p}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              {errors.travelPurpose && <Text style={styles.errorText}>{errors.travelPurpose}</Text>}
              <DatePickerField
                label="Intended Entry Date"
                required
                placeholder="DD/MM/YYYY"
                value={application.tripStartDate}
                onChange={v => {
                  updateApplication({ tripStartDate: v });
                  setErrors(e => ({ ...e, tripStartDate: '' }));
                }}
                error={errors.tripStartDate}
                hint="Date you plan to enter the country"
              />
              <DatePickerField
                label="Intended Exit Date"
                required
                placeholder="DD/MM/YYYY"
                value={application.tripEndDate}
                onChange={v => {
                  updateApplication({ tripEndDate: v });
                  setErrors(e => ({ ...e, tripEndDate: '' }));
                }}
                error={errors.tripEndDate}
                minimumDate={parseDMYToDate(application.tripStartDate) ?? undefined}
              />
            </>
          )}

          {formStep === 'accommodation' && (
            <>
              <InfoBanner message="Accommodation proof (hotel booking or host invitation) is required." variant="warning" />
              <FormField
                label="Accommodation Name"
                placeholder="Hotel / Host name"
                value={application.accommodationName}
                onChangeText={v => updateApplication({ accommodationName: v })}
              />
              <FormField
                label="Accommodation Address"
                placeholder="Full address including city"
                value={application.accommodationAddress}
                onChangeText={v => updateApplication({ accommodationAddress: v })}
                multiline
                numberOfLines={3}
                style={styles.multilineInput}
              />
            </>
          )}
        </View>
      </ScrollView>

      <BottomCTA
        label={formStep === 'accommodation' ? 'Continue to Appointment' : 'Next'}
        onPress={handleNext}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  subStepRow: { flexDirection: 'row', backgroundColor: COLORS.white, paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.neutral100 },
  subStepItem: { flex: 1, alignItems: 'center', gap: 4 },
  subDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.neutral300 },
  subDotActive: { backgroundColor: COLORS.primary },
  subLabel: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.neutral400 },
  subLabelActive: { color: COLORS.primary, fontFamily: FONTS.medium },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  fieldLabel: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700, marginBottom: 8 },
  required: { color: COLORS.error },
  purposeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  purposeChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: COLORS.neutral200, backgroundColor: COLORS.white },
  purposeChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  purposeText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral600 },
  purposeTextActive: { color: COLORS.primary },
  errorText: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.error, marginBottom: 12 },
  multilineInput: { height: 88, paddingTop: 12, textAlignVertical: 'top' },
});
