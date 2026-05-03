import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';

export default function EligibilityResultScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>You're closer than you think.</Text>

          <View style={styles.resultCard}>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeEmoji}>✓</Text>
              </View>
              <Text style={styles.badgeLabel}>Schengen Stay Visa</Text>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>27</Text>
                <Text style={styles.statLabel}>Countries covered</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>90</Text>
                <Text style={styles.statLabel}>Max days</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>10</Text>
                <Text style={styles.statLabel}>Avg. processing</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>Type C</Text>
                <Text style={styles.statLabel}>Visa type</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
              <Text style={styles.secondaryButtonText}>Explore</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/onboarding/passport-upload')}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Continue</Text>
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
  content: { padding: 24, paddingTop: 60 },
  title: { fontFamily: FONTS.bold, fontSize: 28, color: COLORS.neutral900, marginBottom: 24 },
  resultCard: { backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 24, marginBottom: 32 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  badge: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.success, alignItems: 'center', justifyContent: 'center' },
  badgeEmoji: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.white },
  badgeLabel: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.primary },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statItem: { flex: 1, minWidth: '45%', backgroundColor: COLORS.white, borderRadius: 12, padding: 12, alignItems: 'center' },
  statValue: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.primary, marginBottom: 2 },
  statLabel: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral600, textAlign: 'center' },
  actionRow: { flexDirection: 'row', gap: 12 },
  primaryButton: { flex: 1, backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
  secondaryButton: { flex: 1, backgroundColor: COLORS.white, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.neutral200 },
  secondaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.neutral800 },
});
