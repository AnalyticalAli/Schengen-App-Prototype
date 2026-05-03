import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '@/constants/visa';
import { BottomNavigation } from '@/components/BottomNavigation';
import { CircleCheck as CheckCircle, Clock, Globe, FileText } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'Traveler';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.greetingSection}>
            <Text style={styles.greeting}>Hello, {firstName}</Text>
            <Text style={styles.greetingSub}>Let's continue your visa journey</Text>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Application Progress</Text>
              <Text style={styles.progressPercent}>40%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '40%' }]} />
            </View>
            <View style={styles.progressSteps}>
              {[
                { label: 'Visa plan created', done: true },
                { label: 'Passport uploaded', done: true },
                { label: 'Book appointment', done: false },
                { label: 'Fill application form', done: false },
              ].map((item, i) => (
                <View key={i} style={styles.stepRow}>
                  <View style={[styles.stepDot, item.done && styles.stepDotDone]}>
                    {item.done && <Text style={styles.stepCheck}>✓</Text>}
                  </View>
                  <Text style={[styles.stepLabel, item.done && styles.stepLabelDone]}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/explore')} activeOpacity={0.7}>
              <View style={[styles.actionIcon, { backgroundColor: COLORS.primaryLight }]}>
                <Globe size={22} color={COLORS.primary} strokeWidth={2} />
              </View>
              <Text style={styles.actionLabel}>Explore Visas</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/docs')} activeOpacity={0.7}>
              <View style={[styles.actionIcon, { backgroundColor: COLORS.accentLight }]}>
                <FileText size={22} color={COLORS.accent} strokeWidth={2} />
              </View>
              <Text style={styles.actionLabel}>Documents</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/applications')} activeOpacity={0.7}>
              <View style={[styles.actionIcon, { backgroundColor: COLORS.successLight }]}>
                <CheckCircle size={22} color={COLORS.success} strokeWidth={2} />
              </View>
              <Text style={styles.actionLabel}>Applications</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/notifications')} activeOpacity={0.7}>
              <View style={[styles.actionIcon, { backgroundColor: COLORS.warningLight }]}>
                <Clock size={22} color={COLORS.warning} strokeWidth={2} />
              </View>
              <Text style={styles.actionLabel}>Notifications</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tipsSection}>
            <Text style={styles.sectionTitle}>Tips</Text>
            {[
              'Have all documents ready before booking appointment',
              'Apply at least 3 weeks in advance',
              'Check your passport expiry date',
            ].map((tip, i) => (
              <View key={i} style={styles.tipItem}>
                <View style={styles.tipDot} />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  content: { padding: 20, paddingTop: 20, paddingBottom: 24 },
  greetingSection: { marginBottom: 24 },
  greeting: { fontFamily: FONTS.bold, fontSize: 26, color: COLORS.neutral900, marginBottom: 4 },
  greetingSub: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral500 },
  progressCard: { backgroundColor: COLORS.neutral50, borderRadius: 16, padding: 18, marginBottom: 24 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  progressTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800 },
  progressPercent: { fontFamily: FONTS.bold, fontSize: 15, color: COLORS.primary },
  progressBar: { height: 6, backgroundColor: COLORS.neutral200, borderRadius: 3, overflow: 'hidden', marginBottom: 14 },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  progressSteps: { gap: 10 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.neutral300, alignItems: 'center', justifyContent: 'center' },
  stepDotDone: { borderColor: COLORS.success, backgroundColor: COLORS.success },
  stepCheck: { fontFamily: FONTS.bold, fontSize: 12, color: COLORS.white },
  stepLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700 },
  stepLabelDone: { color: COLORS.neutral500, textDecorationLine: 'line-through' },
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.neutral800, marginBottom: 14 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  actionCard: { flex: 1, minWidth: '46%', backgroundColor: COLORS.white, borderRadius: 14, padding: 16, alignItems: 'center', gap: 10, borderWidth: 1, borderColor: COLORS.neutral100 },
  actionIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700, textAlign: 'center' },
  tipsSection: { backgroundColor: COLORS.neutral50, borderRadius: 12, padding: 16, marginBottom: 24 },
  tipItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 8 },
  tipDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: COLORS.primary, marginTop: 6 },
  tipText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700, flex: 1, lineHeight: 19 },
});
