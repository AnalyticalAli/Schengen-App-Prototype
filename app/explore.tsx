import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search, MapPin, ChevronRight, Globe, ArrowRight, Star } from 'lucide-react-native';
import { COLORS, FONTS, POPULAR_COUNTRIES, ALL_COUNTRIES } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { BottomNavigation } from '@/components/BottomNavigation';

export default function ExploreScreen() {
  const router = useRouter();
  const { updateApplication, resetApplication } = useApplication();
  const [query, setQuery] = useState('');

  const filtered = query.trim().length > 1
    ? ALL_COUNTRIES.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSelectCountry = (country: typeof ALL_COUNTRIES[0]) => {
    resetApplication();
    updateApplication({
      flowType: 'single',
      destinationCountry: {
        code: country.code,
        name: country.name,
        flag: country.flag,
        visaType: country.visaType,
        fee: country.fee,
      },
    });
    router.push(`/single/${country.code}`);
  };

  const handleSchengen = () => {
    resetApplication();
    updateApplication({ flowType: 'schengen' });
    router.push('/schengen/destination');
  };

  const handleSingleCountryBrowse = () => {
    setQuery('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good morning!</Text>
              <Text style={styles.headerTitle}>Where do you{'\n'}want to go?</Text>
            </View>
            <View style={styles.flagBadge}>
              <Text style={styles.flagEmoji}>✈️</Text>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchWrapper}>
            <Search size={18} color={COLORS.neutral400} strokeWidth={2} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search any country..."
              placeholderTextColor={COLORS.neutral400}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          {/* Search Results */}
          {filtered.length > 0 && (
            <View style={styles.searchResults}>
              {filtered.map(country => (
                <TouchableOpacity
                  key={country.code}
                  style={styles.searchResultItem}
                  onPress={() => handleSelectCountry(country)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.searchFlag}>{country.flag}</Text>
                  <View style={styles.searchInfo}>
                    <Text style={styles.searchCountryName}>{country.name}</Text>
                    <Text style={styles.searchVisaType}>{country.visaType} Visa</Text>
                  </View>
                  <ChevronRight size={16} color={COLORS.neutral400} />
                </TouchableOpacity>
              ))}
            </View>
          )}
          {query.trim().length > 1 && filtered.length === 0 && (
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>No countries found for "{query}"</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          {/* Schengen Europe Card */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Not sure where to go?</Text>
          </View>

          <TouchableOpacity style={styles.schengenCard} onPress={handleSchengen} activeOpacity={0.92}>
            <Image
              source={{ uri: 'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=800' }}
              style={styles.schengenImage}
            />
            <View style={styles.schengenOverlay} />
            <View style={styles.schengenContent}>
              <View style={styles.schengenBadge}>
                <Globe size={12} color={COLORS.white} strokeWidth={2} />
                <Text style={styles.schengenBadgeText}>Schengen Area</Text>
              </View>
              <Text style={styles.schengenTitle}>Explore Europe</Text>
              <Text style={styles.schengenSubtitle}>Visit 27 countries with one visa</Text>
              <TouchableOpacity style={styles.schengenCTA} onPress={handleSchengen} activeOpacity={0.85}>
                <Text style={styles.schengenCTAText}>Plan My Trip</Text>
                <ArrowRight size={16} color={COLORS.white} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>

          {/* Single Country */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Know your destination?</Text>
          </View>

          <TouchableOpacity
            style={styles.singleCard}
            onPress={handleSingleCountryBrowse}
            activeOpacity={0.9}
          >
            <View style={styles.singleCardLeft}>
              <View style={styles.singleIconWrap}>
                <MapPin size={22} color={COLORS.primary} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.singleCardTitle}>Single Country Visa</Text>
                <Text style={styles.singleCardSub}>Fast, direct application</Text>
              </View>
            </View>
            <View style={styles.singleArrow}>
              <ChevronRight size={20} color={COLORS.primary} strokeWidth={2.5} />
            </View>
          </TouchableOpacity>

          {/* Popular Destinations */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Popular Destinations</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.popularGrid}>
            {POPULAR_COUNTRIES.map(country => (
              <TouchableOpacity
                key={country.code}
                style={styles.popularCard}
                onPress={() => handleSelectCountry(country)}
                activeOpacity={0.9}
              >
                <Image source={{ uri: country.image }} style={styles.popularImage} />
                <View style={styles.popularOverlay} />
                <View style={styles.popularContent}>
                  <Text style={styles.popularFlag}>{country.flag}</Text>
                  <Text style={styles.popularName}>{country.name}</Text>
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularVisaType}>{country.visaType}</Text>
                  </View>
                </View>
                <View style={styles.popularFee}>
                  <Text style={styles.popularFeeText}>
                    {country.fee === 0 ? 'Free' : `€${country.fee}`}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Quick Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNum}>180+</Text>
              <Text style={styles.statLabel}>Countries</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCard}>
              <Text style={styles.statNum}>24h</Text>
              <Text style={styles.statLabel}>Fast Track</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCard}>
              <View style={styles.statStarRow}>
                <Star size={13} color={COLORS.accent} fill={COLORS.accent} />
                <Text style={styles.statNum}>4.9</Text>
              </View>
              <Text style={styles.statLabel}>Rated</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.neutral50,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'web' ? 20 : 12,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 4,
  },
  headerTitle: {
    fontFamily: FONTS.bold,
    fontSize: 26,
    color: COLORS.white,
    lineHeight: 34,
  },
  flagBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagEmoji: {
    fontSize: 24,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: 15,
    color: COLORS.neutral800,
  },
  searchResults: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginTop: 8,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral100,
  },
  searchFlag: {
    fontSize: 22,
    marginRight: 12,
  },
  searchInfo: {
    flex: 1,
  },
  searchCountryName: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    color: COLORS.neutral800,
  },
  searchVisaType: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.neutral500,
    marginTop: 1,
  },
  noResults: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginTop: 8,
    padding: 16,
    alignItems: 'center',
  },
  noResultsText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.neutral500,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionLabel: {
    fontFamily: FONTS.semiBold,
    fontSize: 16,
    color: COLORS.neutral800,
  },
  seeAll: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    color: COLORS.primary,
  },
  schengenCard: {
    borderRadius: 20,
    overflow: 'hidden',
    height: 200,
    marginBottom: 28,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  schengenImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  schengenOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,40,100,0.65)',
  },
  schengenContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-end',
  },
  schengenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginBottom: 8,
    gap: 5,
  },
  schengenBadgeText: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    color: COLORS.white,
  },
  schengenTitle: {
    fontFamily: FONTS.bold,
    fontSize: 22,
    color: COLORS.white,
    marginBottom: 4,
  },
  schengenSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  schengenCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6,
  },
  schengenCTAText: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    color: COLORS.white,
  },
  singleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  singleCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  singleIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  singleCardTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    color: COLORS.neutral800,
  },
  singleCardSub: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.neutral500,
    marginTop: 2,
  },
  singleArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popularGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 28,
  },
  popularCard: {
    width: '47%',
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  popularImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  popularOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  popularContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'flex-end',
  },
  popularFlag: {
    fontSize: 20,
    marginBottom: 4,
  },
  popularName: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    color: COLORS.white,
    marginBottom: 4,
  },
  popularBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  popularVisaType: {
    fontFamily: FONTS.medium,
    fontSize: 10,
    color: COLORS.white,
  },
  popularFee: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  popularFeeText: {
    fontFamily: FONTS.bold,
    fontSize: 11,
    color: COLORS.primary,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.neutral200,
  },
  statNum: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    color: COLORS.neutral800,
  },
  statLabel: {
    fontFamily: FONTS.regular,
    fontSize: 11,
    color: COLORS.neutral500,
    marginTop: 2,
  },
  statStarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
});
