import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { COLORS, FONTS, SCHENGEN_COUNTRIES } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { InfoBanner } from '@/components/ui/InfoBanner';

export default function SchengenDestinationScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string>(
    application.destinationCountry?.code || ''
  );

  const filtered = query.trim()
    ? SCHENGEN_COUNTRIES.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
    : SCHENGEN_COUNTRIES;

  const handleSelect = (code: string) => {
    setSelected(code);
  };

  const handleContinue = () => {
    const country = SCHENGEN_COUNTRIES.find(c => c.code === selected);
    if (!country) return;
    updateApplication({
      destinationCountry: { code: country.code, name: country.name, flag: country.flag },
      mainDestinationCountry: country.name,
    });
    router.push('/schengen/dates');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={1} totalSteps={12} title="Main Destination" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Text style={styles.heading}>Where are you going mainly?</Text>
          <Text style={styles.subheading}>This will be your primary destination for the visa application. You can add more countries in the next steps.</Text>

          <InfoBanner
            message="The main destination is where you'll spend the most time, or your first point of entry."
            variant="info"
          />

          <View style={styles.searchBar}>
            <Search size={16} color={COLORS.neutral400} strokeWidth={2} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Schengen countries..."
              placeholderTextColor={COLORS.neutral400}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <View style={styles.grid}>
            {filtered.map(country => (
              <TouchableOpacity
                key={country.code}
                style={[styles.countryChip, selected === country.code && styles.countryChipActive]}
                onPress={() => handleSelect(country.code)}
                activeOpacity={0.8}
              >
                <Text style={styles.countryFlag}>{country.flag}</Text>
                <Text style={[styles.countryName, selected === country.code && styles.countryNameActive]}>
                  {country.name}
                </Text>
                {selected === country.code && (
                  <View style={styles.selectedDot} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomCTA
        label="Continue"
        onPress={handleContinue}
        disabled={!selected}
        hint={selected ? `Selected: ${SCHENGEN_COUNTRIES.find(c => c.code === selected)?.name}` : 'Select a country to continue'}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  heading: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.neutral900, marginBottom: 8 },
  subheading: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600, lineHeight: 20, marginBottom: 16 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, paddingHorizontal: 14, height: 46, gap: 10, marginBottom: 16 },
  searchInput: { flex: 1, fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral800 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  countryChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 30, borderWidth: 1.5, borderColor: COLORS.neutral200, paddingHorizontal: 12, paddingVertical: 8, gap: 6, position: 'relative' },
  countryChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  countryFlag: { fontSize: 18 },
  countryName: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700 },
  countryNameActive: { color: COLORS.primary },
  selectedDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
});
