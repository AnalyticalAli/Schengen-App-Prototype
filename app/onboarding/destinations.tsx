import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

const DESTINATIONS = [
  { code: 'ES', name: 'Spain', flag: '🇪🇸', days: '15-30', processing: '5-7 days', stay: '90 days', badge: 'Best fit' },
  { code: 'GR', name: 'Greece', flag: '🇬🇷', days: '15-30', processing: '7-10 days', stay: '90 days', badge: 'Popular' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', days: '15-30', processing: '7-10 days', stay: '90 days', badge: null },
  { code: 'FI', name: 'Finland', flag: '🇫🇮', days: '30-60', processing: '10-15 days', stay: '90 days', badge: null },
];

export default function DestinationsScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = query.trim() ? DESTINATIONS.filter(d => d.name.toLowerCase().includes(query.toLowerCase())) : DESTINATIONS;

  const handleSelect = (code: string) => {
    setSelected(code);
    router.push(`/onboarding/destination-confirm?country=${code}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Best destinations for you</Text>

          <View style={styles.searchBar}>
            <Search size={18} color={COLORS.neutral400} strokeWidth={2} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search countries of visa type"
              placeholderTextColor={COLORS.neutral400}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          {filtered.map(dest => (
            <TouchableOpacity
              key={dest.code}
              style={styles.destCard}
              onPress={() => handleSelect(dest.code)}
              activeOpacity={0.8}
            >
              <View style={styles.destLeft}>
                <Text style={styles.flag}>{dest.flag}</Text>
                <View>
                  <Text style={styles.destName}>{dest.name}</Text>
                  {dest.badge && <View style={styles.badge}><Text style={styles.badgeText}>{dest.badge}</Text></View>}
                </View>
              </View>
              <View style={styles.destRight}>
                <Text style={styles.destInfo}>{dest.processing}</Text>
                <Text style={styles.destMuted}>{dest.days}</Text>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.primaryButton, !selected && styles.primaryButtonDisabled]}
            onPress={() => selected && router.push(`/onboarding/destination-confirm?country=${selected}`)}
            disabled={!selected}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Start my visa plan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1 },
  content: { padding: 24, paddingTop: 40 },
  title: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.neutral900, marginBottom: 20 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.neutral100, borderRadius: 12, paddingHorizontal: 14, height: 48, gap: 10, marginBottom: 20 },
  searchInput: { flex: 1, fontFamily: FONTS.regular, fontSize: 15, color: COLORS.neutral800 },
  destCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: COLORS.neutral200, marginBottom: 12 },
  destLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  flag: { fontSize: 28 },
  destName: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800 },
  badge: { backgroundColor: COLORS.primaryLight, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4 },
  badgeText: { fontFamily: FONTS.medium, fontSize: 11, color: COLORS.primary },
  destRight: { alignItems: 'flex-end' },
  destInfo: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.neutral800 },
  destMuted: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500, marginTop: 2 },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
