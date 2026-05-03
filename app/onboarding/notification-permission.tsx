import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

export default function NotificationPermissionScreen() {
  const router = useRouter();

  const handleTurnOn = () => {
    Alert.alert('Notifications', 'Notification permission granted (simulated)');
    router.push('/onboarding/start');
  };

  const handleMaybeLater = () => {
    router.push('/onboarding/start');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationCircle}>
            <Bell size={48} color={COLORS.primary} strokeWidth={1.5} />
          </View>
        </View>

        <Text style={styles.heading}>Never Miss an Update</Text>
        <Text style={styles.subtext}>
          Turn on notifications to receive timely alerts about your visa progress, documents, and appointments.
        </Text>

        <TouchableOpacity style={styles.primaryButton} onPress={handleTurnOn} activeOpacity={0.85}>
          <Text style={styles.primaryButtonText}>Turn On</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleMaybeLater}>
          <Text style={styles.secondaryLink}>May Be later</Text>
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
