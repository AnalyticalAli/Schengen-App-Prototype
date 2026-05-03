import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Shield, Circle as HelpCircle, ChevronRight, LogOut, Bell, CreditCard } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { useAuth } from '@/context/AuthContext';

const MENU_ITEMS = [
  { icon: User, label: 'Personal Information', sub: 'Name, passport, nationality' },
  { icon: CreditCard, label: 'Payment Methods', sub: 'Cards & billing history' },
  { icon: Bell, label: 'Notification Preferences', sub: 'Manage alerts' },
  { icon: Shield, label: 'Privacy & Security', sub: 'Password, 2FA' },
  { icon: HelpCircle, label: 'Help & Support', sub: 'FAQs, contact us' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  const initials = user?.user_metadata?.full_name
    ?.split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase() || 'U';
  const displayName = user?.user_metadata?.full_name || 'User';
  const displayEmail = user?.email || '';

  const handleSignOut = async () => {
    await signOut();
    router.replace('/signin');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.email}>{displayEmail}</Text>
          <View style={styles.verifiedBadge}>
            <Shield size={12} color={COLORS.success} strokeWidth={2} />
            <Text style={styles.verifiedText}>Verified Account</Text>
          </View>
        </View>

        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item, i) => {
            const { icon: Icon } = item;
            return (
              <TouchableOpacity key={i} style={[styles.menuItem, i < MENU_ITEMS.length - 1 && styles.menuBorder]} activeOpacity={0.7}>
                <View style={styles.menuLeft}>
                  <View style={styles.menuIconWrap}>
                    <Icon size={18} color={COLORS.primary} strokeWidth={2} />
                  </View>
                  <View>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    <Text style={styles.menuSub}>{item.sub}</Text>
                  </View>
                </View>
                <ChevronRight size={18} color={COLORS.neutral400} />
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleSignOut} activeOpacity={0.85}>
          <LogOut size={18} color={COLORS.error} strokeWidth={2} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  profileCard: { backgroundColor: COLORS.white, margin: 20, borderRadius: 20, padding: 24, alignItems: 'center', shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.white },
  name: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.neutral900, marginBottom: 4 },
  email: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral500, marginBottom: 10 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.successLight, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4, gap: 5 },
  verifiedText: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.success },
  menuSection: { backgroundColor: COLORS.white, marginHorizontal: 20, borderRadius: 16, marginBottom: 16, overflow: 'hidden', shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.neutral100 },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  menuIconWrap: { width: 38, height: 38, borderRadius: 10, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.neutral800 },
  menuSub: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral400, marginTop: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, marginHorizontal: 20, marginBottom: 32, borderRadius: 14, padding: 16, gap: 8, borderWidth: 1.5, borderColor: COLORS.errorLight },
  logoutText: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.error },
});
