import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Upload, Camera } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { InfoBanner } from '@/components/ui/InfoBanner';

export default function PassportUploadScreen() {
  const router = useRouter();
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = () => {
    Alert.alert('Upload', 'File picker would open here (simulated)');
    setUploaded(true);
  };

  const handleCamera = () => {
    Alert.alert('Camera', 'Camera would open here (simulated)');
    setUploaded(true);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Upload your Passport</Text>
          <Text style={styles.subtitle}>Protected by 256-bit AES encryption</Text>

          <InfoBanner message="High quality, well-lit photos work best for faster processing" variant="info" />

          {!uploaded ? (
            <>
              <TouchableOpacity style={styles.uploadBox} onPress={handleUpload} activeOpacity={0.8}>
                <Upload size={40} color={COLORS.primary} strokeWidth={1.5} />
                <Text style={styles.uploadTitle}>Tap to upload from gallery</Text>
                <Text style={styles.uploadSubtitle}>JPG, PNG up to 5MB</Text>
              </TouchableOpacity>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity style={styles.cameraBox} onPress={handleCamera} activeOpacity={0.8}>
                <Camera size={40} color={COLORS.primary} strokeWidth={1.5} />
                <Text style={styles.cameraTitle}>Take a photo now</Text>
                <Text style={styles.cameraSubtitle}>Use your device camera</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.uploadedCard}>
              <View style={styles.uploadedCheckmark}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
              <Text style={styles.uploadedTitle}>Passport uploaded successfully</Text>
              <Text style={styles.uploadedSubtitle}>Processing document...</Text>
            </View>
          )}

          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>Tips for a good scan</Text>
            {['Place document on white background', 'Ensure good lighting', 'All four corners visible'].map((tip, i) => (
              <View key={i} style={styles.tipRow}>
                <View style={styles.tipDot} />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !uploaded && styles.primaryButtonDisabled]}
            onPress={() => uploaded && router.push('/onboarding/passport-confirm')}
            disabled={!uploaded}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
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
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 4 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600, marginBottom: 16 },
  uploadBox: { backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 32, alignItems: 'center', marginBottom: 16, borderWidth: 2, borderStyle: 'dashed', borderColor: COLORS.primary },
  uploadTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.primary, marginTop: 12 },
  uploadSubtitle: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral600, marginTop: 4 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.neutral200 },
  dividerText: { fontFamily: FONTS.semiBold, fontSize: 12, color: COLORS.neutral500 },
  cameraBox: { backgroundColor: COLORS.neutral100, borderRadius: 16, padding: 32, alignItems: 'center', marginBottom: 24 },
  cameraTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginTop: 12 },
  cameraSubtitle: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral600, marginTop: 4 },
  uploadedCard: { backgroundColor: COLORS.successLight, borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 24 },
  uploadedCheckmark: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.success, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  checkmark: { fontFamily: FONTS.bold, fontSize: 28, color: COLORS.white },
  uploadedTitle: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.success },
  uploadedSubtitle: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral600, marginTop: 4 },
  tipsSection: { backgroundColor: COLORS.neutral50, borderRadius: 12, padding: 16, marginBottom: 24 },
  tipsTitle: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.neutral800, marginBottom: 10 },
  tipRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  tipDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary },
  tipText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700 },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
