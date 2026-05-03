import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScanFace } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

export default function SmartGateScreen() {
  const router = useRouter();

  const handleContinue = () => {
    router.push('/onboarding/location-permission');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationCircle}>
            <ScanFace size={48} color={COLORS.primary} strokeWidth={1.5} />
          </View>
        </View>

        <Text style={styles.heading}>Smart Gate Access</Text>
        <Text style={styles.subtext}>
          Experience lightning-fast visa applications. Use our secure biometric scanning to instantly autofill your details and skip the paperwork.
        </Text>

        <TouchableOpacity style={styles.primaryButton} onPress={handleContinue} activeOpacity={0.85}>
          <Text style={styles.primaryButtonText}>Enable Smart Scan</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleContinue}>
          <Text style={styles.secondaryLink}>Skip for now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingBottom: 60 },
  illustrationContainer: { marginBottom: 40, alignItems: 'center' },
  illustrationCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  heading: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 12, textAlign: 'center' },
  subtext: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600, marginBottom: 32, textAlign: 'center', lineHeight: 21 },
  primaryButton: { width: '100%', backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
  secondaryLink: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral600 },
});
