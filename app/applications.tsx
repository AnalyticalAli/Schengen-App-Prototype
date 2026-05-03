import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { FileText, Clock, CircleCheck as CheckCircle, CircleAlert as AlertCircle } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { BottomNavigation } from '@/components/BottomNavigation';

const MOCK_APPS = [
  { id: '1', country: 'France', flag: '🇫🇷', type: 'Schengen', status: 'in_progress', date: 'Apr 28, 2026', ref: 'VIS-2026-0012' },
  { id: '2', country: 'Japan', flag: '🇯🇵', type: 'Tourist', status: 'approved', date: 'Mar 15, 2026', ref: 'VIS-2026-0007' },
  { id: '3', country: 'UAE', flag: '🇦🇪', type: 'Tourist', status: 'pending_docs', date: 'May 1, 2026', ref: 'VIS-2026-0015' },
];

const STATUS_CONFIG = {
  in_progress: { label: 'In Progress', color: COLORS.primary, bg: COLORS.primaryLight, Icon: Clock },
  approved: { label: 'Approved', color: COLORS.success, bg: COLORS.successLight, Icon: CheckCircle },
  pending_docs: { label: 'Docs Required', color: COLORS.warning, bg: COLORS.warningLight, Icon: AlertCircle },
};

export default function ApplicationsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>My Applications</Text>
        <Text style={styles.subtitle}>{MOCK_APPS.length} active</Text>
      </View>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {MOCK_APPS.map(app => {
            const cfg = STATUS_CONFIG[app.status as keyof typeof STATUS_CONFIG];
            const { Icon } = cfg;
            return (
              <View key={app.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.flag}>{app.flag}</Text>
                  <View style={styles.cardInfo}>
                    <Text style={styles.countryName}>{app.country}</Text>
                    <Text style={styles.visaType}>{app.type} Visa</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                    <Icon size={12} color={cfg.color} strokeWidth={2} />
                    <Text style={[styles.statusText, { color: cfg.color }]}>{cfg.label}</Text>
                  </View>
                </View>
                <View style={styles.cardBottom}>
                  <Text style={styles.refLabel}>Ref: <Text style={styles.refValue}>{app.ref}</Text></Text>
                  <Text style={styles.dateText}>{app.date}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.emptyState}>
          <FileText size={40} color={COLORS.neutral300} strokeWidth={1.5} />
          <Text style={styles.emptyTitle}>Start a new application</Text>
          <Text style={styles.emptyText}>Go to Explore to apply for a visa</Text>
        </View>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral100,
  },
  title: { fontFamily: FONTS.bold, fontSize: 22, color: COLORS.neutral900 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral500, marginTop: 2 },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  list: { padding: 20, gap: 12 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  flag: { fontSize: 28, marginRight: 12 },
  cardInfo: { flex: 1 },
  countryName: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800 },
  visaType: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500, marginTop: 1 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  statusText: { fontFamily: FONTS.medium, fontSize: 11 },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral100,
    paddingTop: 10,
  },
  refLabel: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  refValue: { fontFamily: FONTS.medium, color: COLORS.neutral700 },
  dateText: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral400 },
  emptyState: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 40,
    gap: 8,
  },
  emptyTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral600 },
  emptyText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral400 },
});
