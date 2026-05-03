import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Hop as Home, Globe, FileText, User } from 'lucide-react-native';
import { COLORS } from '@/constants/visa';

export function BottomNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    { name: 'home', icon: Home, route: '/home' },
    { name: 'explore', icon: Globe, route: '/explore' },
    { name: 'docs', icon: FileText, route: '/docs' },
    { name: 'profile', icon: User, route: '/profile' },
  ];

  const isActive = (route: string) => pathname === route;

  return (
    <View style={styles.container}>
      {tabs.map(tab => {
        const Icon = tab.icon;
        const active = isActive(tab.route);
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => router.push(tab.route as any)}
            activeOpacity={0.7}
          >
            <Icon size={24} color={active ? COLORS.primary : COLORS.neutral400} strokeWidth={2} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral200,
    paddingBottom: 8,
    paddingTop: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
});
