import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Bell, CircleCheck as CheckCircle, Clock, FileText } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { BottomNavigation } from '@/components/BottomNavigation';

const NOTIFICATIONS = [
  { id: '1', icon: CheckCircle, color: COLORS.success, title: 'Visa Approved!', body: 'Your Japan tourist visa has been approved. Valid from May 15.', time: '2 hours ago' },
  { id: '2', icon: Clock, color: COLORS.warning, title: 'Appointment Reminder', body: 'Your France visa appointment is tomorrow at 10:00 AM at VFS Global.', time: 'Yesterday' },
  { id: '3', icon: FileText, color: COLORS.primary, title: 'Documents Required', body: 'UAE application needs hotel booking confirmation.', time: '3 days ago' },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
      </View>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {NOTIFICATIONS.map(n => {
            const { icon: Icon } = n;
            return (
              <View key={n.id} style={styles.card}>
                <View style={[styles.iconWrap, { backgroundColor: n.color + '18' }]}>
                  <Icon size={20} color={n.color} strokeWidth={2} />
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.notifTitle}>{n.title}</Text>
                  <Text style={styles.notifBody}>{n.body}</Text>
                  <Text style={styles.notifTime}>{n.time}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: COLORS.neutral100 },
  title: { fontFamily: FONTS.bold, fontSize: 22, color: COLORS.neutral900 },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  list: { padding: 20, gap: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'flex-start', gap: 14, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  cardBody: { flex: 1 },
  notifTitle: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral800, marginBottom: 4 },
  notifBody: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600, lineHeight: 19, marginBottom: 6 },
  notifTime: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral400 },
});
