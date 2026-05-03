import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Trash2, Search, ChevronDown, Star } from 'lucide-react-native';
import { COLORS, FONTS, SCHENGEN_COUNTRIES } from '@/constants/visa';
import { useApplication, SchengenCountryEntry } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { DatePickerField, parseDMYToDate } from '@/components/ui/DatePickerField';
import { InfoBanner } from '@/components/ui/InfoBanner';

function calcNights(start: string, end: string): number {
  if (!start || !end) return 0;
  const [sd, sm, sy] = start.split('/').map(Number);
  const [ed, em, ey] = end.split('/').map(Number);
  if (!sd || !sm || !sy || !ed || !em || !ey) return 0;
  const s = new Date(sy, sm - 1, sd);
  const e = new Date(ey, em - 1, ed);
  const diff = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);
  return diff > 0 ? Math.ceil(diff) : 0;
}

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

export default function SchengenCountriesScreen() {
  const router = useRouter();
  const { application, updateApplication, computedMainDestination } = useApplication();
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState('');
  const [countryStart, setCountryStart] = useState('');
  const [countryEnd, setCountryEnd] = useState('');

  const countries = application.schengenCountries;
  const totalNights = countries.reduce((sum, c) => sum + c.nights, 0);
  const computedMain = computedMainDestination();

  const filtered = searchQuery.trim()
    ? SCHENGEN_COUNTRIES.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : SCHENGEN_COUNTRIES;

  const addedCodes = new Set(countries.map(c => c.code));

  const handleAddCountry = () => {
    const nights = calcNights(countryStart, countryEnd);
    if (!selectedCode || nights <= 0) return;

    const countryData = SCHENGEN_COUNTRIES.find(c => c.code === selectedCode)!;
    const newEntry: SchengenCountryEntry = {
      code: selectedCode,
      name: countryData.name,
      flag: countryData.flag,
      startDate: countryStart,
      endDate: countryEnd,
      nights,
      isMainDestination: false,
    };

    const updated = [...countries, newEntry];
    updateApplication({ schengenCountries: updated });
    setShowModal(false);
    setSelectedCode('');
    setCountryStart('');
    setCountryEnd('');
    setSearchQuery('');
  };

  const handleRemove = (code: string) => {
    updateApplication({ schengenCountries: countries.filter(c => c.code !== code) });
  };

  const handleContinue = () => {
    router.push('/schengen/summary');
  };

  const nights = calcNights(countryStart, countryEnd);

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={3} totalSteps={12} title="Trip Countries" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.heading}>Add Countries</Text>
              <Text style={styles.subheading}>Which Schengen countries will you visit?</Text>
            </View>
            <TouchableOpacity style={styles.addBtn} onPress={() => setShowModal(true)} activeOpacity={0.85}>
              <Plus size={18} color={COLORS.white} strokeWidth={2.5} />
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>

          {/* Main destination suggestion */}
          {computedMain && (
            <View style={styles.suggestionBanner}>
              <Star size={14} color={COLORS.accent} fill={COLORS.accent} strokeWidth={2} />
              <Text style={styles.suggestionText}>
                Based on your trip, <Text style={styles.suggestionHighlight}>{computedMain.name}</Text> will be your main destination ({computedMain.nights} nights — longest stay)
              </Text>
            </View>
          )}

          <InfoBanner
            message="Add all countries you'll visit. The main destination (longest stay) handles your visa application."
            variant="info"
          />

          {/* Total nights */}
          {totalNights > 0 && (
            <View style={[styles.totalCard, totalNights > 90 ? styles.totalCardError : null]}>
              <Text style={styles.totalNights}>{totalNights} nights total</Text>
              <Text style={[styles.totalLimit, totalNights > 90 ? { color: COLORS.error } : null]}>
                {totalNights > 90 ? 'Exceeds 90-night Schengen limit!' : `${90 - totalNights} nights remaining`}
              </Text>
            </View>
          )}

          {/* Countries List */}
          {countries.length === 0 ? (
            <TouchableOpacity style={styles.emptyCard} onPress={() => setShowModal(true)} activeOpacity={0.8}>
              <Plus size={24} color={COLORS.neutral400} strokeWidth={1.5} />
              <Text style={styles.emptyText}>Tap to add your first country</Text>
            </TouchableOpacity>
          ) : (
            countries.map((c, i) => {
              const isMain = computedMain?.code === c.code;
              return (
                <View key={c.code} style={[styles.countryCard, isMain && styles.countryCardMain]}>
                  <View style={styles.countryCardLeft}>
                    <Text style={styles.countryFlag}>{c.flag}</Text>
                    <View>
                      <View style={styles.countryNameRow}>
                        <Text style={styles.countryName}>{c.name}</Text>
                        {isMain && (
                          <View style={styles.mainBadge}>
                            <Star size={10} color={COLORS.accent} fill={COLORS.accent} />
                            <Text style={styles.mainBadgeText}>Main Destination</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.countryDates}>{c.startDate} – {c.endDate}</Text>
                    </View>
                  </View>
                  <View style={styles.countryCardRight}>
                    <View style={[styles.nightsBadge, isMain ? styles.nightsBadgeMain : null]}>
                      <Text style={[styles.nightsNum, isMain ? { color: COLORS.accent } : null]}>{c.nights}</Text>
                      <Text style={[styles.nightsLabel, isMain ? { color: COLORS.accent } : null]}>nights</Text>
                    </View>
                    <TouchableOpacity onPress={() => handleRemove(c.code)} style={styles.removeBtn} activeOpacity={0.7}>
                      <Trash2 size={16} color={COLORS.neutral400} strokeWidth={2} />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      <BottomCTA
        label="Continue to Trip Summary"
        onPress={handleContinue}
        disabled={countries.length === 0}
        hint={countries.length === 0 ? 'Add at least one country to continue' : undefined}
      />

      {/* Add Country Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalSafe}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add a Country</Text>
            <TouchableOpacity onPress={() => setShowModal(false)} style={styles.closeBtn} activeOpacity={0.7}>
              <Text style={styles.closeBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <View style={styles.modalContent}>
              {/* Country search */}
              <Text style={styles.modalLabel}>Select Country</Text>
              <View style={styles.searchBar}>
                <Search size={16} color={COLORS.neutral400} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search country..."
                  placeholderTextColor={COLORS.neutral400}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.countryScroll}>
                {filtered.filter(c => !addedCodes.has(c.code)).map(c => (
                  <TouchableOpacity
                    key={c.code}
                    style={[styles.countryPill, selectedCode === c.code && styles.countryPillActive]}
                    onPress={() => setSelectedCode(c.code)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.pillFlag}>{c.flag}</Text>
                    <Text style={[styles.pillName, selectedCode === c.code && styles.pillNameActive]}>
                      {c.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <DatePickerField
                label="Arrival Date"
                placeholder="DD/MM/YYYY"
                value={countryStart}
                onChange={setCountryStart}
              />
              <DatePickerField
                label="Departure Date"
                placeholder="DD/MM/YYYY"
                value={countryEnd}
                onChange={setCountryEnd}
                minimumDate={parseDMYToDate(countryStart) ?? undefined}
              />
              {nights > 0 && (
                <View style={styles.nightsPreview}>
                  <Text style={styles.nightsPreviewText}>{nights} nights in {SCHENGEN_COUNTRIES.find(c => c.code === selectedCode)?.name || '...'}</Text>
                </View>
              )}
            </View>
          </ScrollView>
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={[styles.saveBtn, (!selectedCode || nights <= 0) && styles.saveBtnDisabled]}
              onPress={handleAddCountry}
              disabled={!selectedCode || nights <= 0}
              activeOpacity={0.85}
            >
              <Text style={styles.saveBtnText}>Add Country</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  heading: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.neutral900, marginBottom: 4 },
  subheading: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600 },
  addBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, gap: 6 },
  addBtnText: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.white },
  suggestionBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: COLORS.accentLight, borderRadius: 12, padding: 12, marginBottom: 12, borderLeftWidth: 3, borderLeftColor: COLORS.accent },
  suggestionText: { flex: 1, fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral700, lineHeight: 19 },
  suggestionHighlight: { fontFamily: FONTS.semiBold, color: COLORS.warning },
  totalCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.primaryLight, borderRadius: 12, padding: 14, marginBottom: 12 },
  totalCardError: { backgroundColor: COLORS.errorLight },
  totalNights: { fontFamily: FONTS.bold, fontSize: 15, color: COLORS.primary },
  totalLimit: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral600 },
  emptyCard: { alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 32, borderWidth: 1.5, borderColor: COLORS.neutral200, borderStyle: 'dashed', gap: 8 },
  emptyText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral400 },
  countryCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: COLORS.white, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1.5, borderColor: COLORS.neutral200, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  countryCardMain: { borderColor: COLORS.accent, backgroundColor: '#FFFBEB' },
  countryCardLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, flex: 1 },
  countryFlag: { fontSize: 24 },
  countryNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  countryName: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral800 },
  mainBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.accentLight, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  mainBadgeText: { fontFamily: FONTS.medium, fontSize: 10, color: COLORS.warning },
  countryDates: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  countryCardRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  nightsBadge: { alignItems: 'center', backgroundColor: COLORS.primaryLight, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  nightsBadgeMain: { backgroundColor: COLORS.accentLight },
  nightsNum: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.primary },
  nightsLabel: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.neutral500 },
  removeBtn: { padding: 8 },
  modalSafe: { flex: 1, backgroundColor: COLORS.white },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.neutral100 },
  modalTitle: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.neutral900 },
  closeBtn: { paddingHorizontal: 12, paddingVertical: 6 },
  closeBtnText: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.primary },
  modalScroll: { flex: 1 },
  modalContent: { padding: 20 },
  modalLabel: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700, marginBottom: 8 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.neutral100, borderRadius: 10, paddingHorizontal: 12, height: 42, gap: 8, marginBottom: 12 },
  searchInput: { flex: 1, fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral800 },
  countryScroll: { marginBottom: 20 },
  countryPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.white, borderRadius: 24, borderWidth: 1.5, borderColor: COLORS.neutral200, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8 },
  countryPillActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  pillFlag: { fontSize: 18 },
  pillName: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700 },
  pillNameActive: { color: COLORS.primary },
  nightsPreview: { backgroundColor: COLORS.primaryLight, borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 16 },
  nightsPreviewText: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.primary },
  modalFooter: { padding: 20, borderTopWidth: 1, borderTopColor: COLORS.neutral100 },
  saveBtn: { backgroundColor: COLORS.primary, borderRadius: 14, height: 52, alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: COLORS.neutral300 },
  saveBtnText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
