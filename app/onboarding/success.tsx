import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { CircleCheck as CheckCircle } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

export default function OnboardingSuccessScreen() {
  const router = useRouter();
  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 60,
      friction: 5,
    }).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Animated.View style={[styles.checkIcon, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.checkCircle}>
              <CheckCircle size={56} color={COLORS.success} fill={COLORS.successLight} strokeWidth={1.5} />
            </View>
          </Animated.View>

          <Text style={styles.title}>You've completed your first step.</Text>
          <Text style={styles.subtitle}>Your application is officially in motion.</Text>

          <View style={styles.progressCard}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '40%' }]} />
            </View>
            <Text style={styles.progressText}>40% Complete</Text>
          </View>

          <View style={styles.checklist}>
            {[
              { label: 'Visa plan created', done: true },
              { label: 'Passport uploaded', done: true },
              { label: 'Book appointment', done: false },
              { label: 'Fill application form', done: false },
            ].map((item, i) => (
              <View key={i} style={styles.checklistItem}>
                <View style={[styles.checklistCheck, item.done && styles.checklistCheckDone]}>
                  {item.done && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={[styles.checklistLabel, item.done && styles.checklistLabelDone]}>{item.label}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.replace('/home')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Explore now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  content: { padding: 24, paddingTop: 60, alignItems: 'center' },
  checkIcon: { marginBottom: 24 },
  checkCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.successLight, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 8, textAlign: 'center' },
  subtitle: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600, marginBottom: 24, textAlign: 'center' },
  progressCard: { width: '100%', backgroundColor: COLORS.neutral50, borderRadius: 14, padding: 16, marginBottom: 28 },
  progressBar: { height: 6, backgroundColor: COLORS.neutral200, borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  progressText: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.primary, textAlign: 'center' },
  checklist: { width: '100%', gap: 12, marginBottom: 32 },
  checklistItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  checklistCheck: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: COLORS.neutral300, alignItems: 'center', justifyContent: 'center' },
  checklistCheckDone: { borderColor: COLORS.success, backgroundColor: COLORS.success },
  checkmark: { fontFamily: FONTS.bold, fontSize: 14, color: COLORS.white },
  checklistLabel: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral700 },
  checklistLabelDone: { color: COLORS.neutral500, textDecorationLine: 'line-through' },
  primaryButton: { width: '100%', backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
