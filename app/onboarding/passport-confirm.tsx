import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { CreditCard as Edit2 } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { InfoBanner } from '@/components/ui/InfoBanner';

export default function PassportConfirmScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>We filled this for you</Text>
          <Text style={styles.subtitle}>AI-extracted passport information</Text>

          <InfoBanner message="Review the information below. Corrections will be made during final submission." variant="info" />

          <View style={styles.dataCard}>
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Name</Text>
              <Text style={styles.dataValue}>Al Rashid Ahmed</Text>
            </View>
            <View style={styles.dataDivider} />
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Passport No.</Text>
              <Text style={styles.dataValue}>AA1234567</Text>
            </View>
            <View style={styles.dataDivider} />
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Issue Date</Text>
              <Text style={styles.dataValue}>15 Jan 2021</Text>
            </View>
            <View style={styles.dataDivider} />
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Expiry Date</Text>
              <Text style={styles.dataValue}>14 Jan 2031</Text>
            </View>
            <View style={styles.dataDivider} />
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Nationality</Text>
              <Text style={styles.dataValue}>Egyptian</Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
              <Edit2 size={16} color={COLORS.neutral600} strokeWidth={2} />
              <Text style={styles.secondaryButtonText}>Edit manually</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/onboarding/success')}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Looks good</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  content: { padding: 24, paddingTop: 40 },
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 4 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600, marginBottom: 16 },
  dataCard: { backgroundColor: COLORS.white, borderRadius: 14, borderWidth: 1, borderColor: COLORS.neutral200, padding: 16, marginBottom: 24 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  dataLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600 },
  dataValue: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral900 },
  dataDivider: { height: 1, backgroundColor: COLORS.neutral100 },
  actionRow: { flexDirection: 'row', gap: 12 },
  primaryButton: { flex: 1, backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
  secondaryButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, borderRadius: 24, height: 52, borderWidth: 1.5, borderColor: COLORS.neutral200, gap: 8 },
  secondaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral700 },
});
