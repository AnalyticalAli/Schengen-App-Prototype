import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';

export default function OnboardingStartScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<'know' | 'help' | null>(null);

  const handleContinue = () => {
    if (selected === 'know') {
      router.push('/onboarding/travel-profile');
    } else if (selected === 'help') {
      router.push('/onboarding/explore-path/where');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.headerSection}>
            <Text style={styles.heroText}>Your visa,</Text>
            <Text style={styles.heroTextBold}>sorted.</Text>
            <Text style={styles.subtext}>Apply for a Schengen visa in minutes — days of confusion, gone.</Text>
          </View>

          <View style={styles.optionsSection}>
            {/* Option A */}
            <TouchableOpacity
              style={[styles.optionCard, selected === 'know' && styles.optionCardActive]}
              onPress={() => setSelected('know')}
              activeOpacity={0.85}
            >
              <View style={styles.optionRadio}>
                {selected === 'know' && <View style={styles.optionRadioDot} />}
              </View>
              <View style={styles.optionContent}>
                <Text style={[styles.optionTitle, selected === 'know' && styles.optionTitleActive]}>
                  I know where I'm going
                </Text>
                <Text style={styles.optionDescription}>Select from your preferred destinations</Text>
              </View>
            </TouchableOpacity>

            {/* Option B */}
            <TouchableOpacity
              style={[styles.optionCard, selected === 'help' && styles.optionCardActive]}
              onPress={() => setSelected('help')}
              activeOpacity={0.85}
            >
              <View style={styles.optionRadio}>
                {selected === 'help' && <View style={styles.optionRadioDot} />}
              </View>
              <View style={styles.optionContent}>
                <Text style={[styles.optionTitle, selected === 'help' && styles.optionTitleActive]}>
                  Help me decide where to go
                </Text>
                <Text style={styles.optionDescription}>Get personalized destination recommendations</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, !selected && styles.primaryButtonDisabled]}
            onPress={handleContinue}
            disabled={!selected}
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
  content: { padding: 24, paddingTop: 60 },
  headerSection: { marginBottom: 40 },
  heroText: { fontFamily: FONTS.regular, fontSize: 36, color: COLORS.neutral600, marginBottom: 0 },
  heroTextBold: { fontFamily: FONTS.bold, fontSize: 36, color: COLORS.neutral900, marginBottom: 12 },
  subtext: { fontFamily: FONTS.regular, fontSize: 15, color: COLORS.neutral600, lineHeight: 23 },
  optionsSection: { gap: 12, marginBottom: 32 },
  optionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: COLORS.neutral200, gap: 12 },
  optionCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  optionRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.neutral300, alignItems: 'center', justifyContent: 'center' },
  optionRadioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  optionContent: { flex: 1 },
  optionTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 4 },
  optionTitleActive: { color: COLORS.primary },
  optionDescription: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
