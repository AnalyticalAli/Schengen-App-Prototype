import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Calendar } from 'lucide-react-native';
import { COLORS, FONTS, APPOINTMENT_SLOTS } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { InfoBanner } from '@/components/ui/InfoBanner';

const LOCATIONS = [
  { id: 'vfs1', name: 'VFS Global - City Center', address: '123 Main Street, Downtown' },
  { id: 'vfs2', name: 'VFS Global - North Campus', address: '456 North Ave, Suite 200' },
  { id: 'consulate', name: 'French Consulate', address: '789 Embassy Row' },
];

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function AppointmentScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0].id);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [error, setError] = useState('');

  const availableSlots = APPOINTMENT_SLOTS.find(s => s.date === selectedDate);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${DAYS_OF_WEEK[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
  };

  const handleContinue = () => {
    if (!selectedDate || !selectedTime) {
      setError('Please select a date and time slot.');
      return;
    }
    const loc = LOCATIONS.find(l => l.id === selectedLocation);
    updateApplication({
      appointmentDate: selectedDate,
      appointmentTime: selectedTime,
      appointmentLocation: loc?.name || '',
    });
    router.push('/single/otp');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={3} totalSteps={7} title="Book Appointment" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <InfoBanner message="Biometric appointment required. Bring all original documents." variant="info" />

          {/* Location */}
          <Text style={styles.sectionTitle}>Select Location</Text>
          {LOCATIONS.map(loc => (
            <TouchableOpacity
              key={loc.id}
              style={[styles.locationCard, selectedLocation === loc.id && styles.locationCardActive]}
              onPress={() => setSelectedLocation(loc.id)}
              activeOpacity={0.8}
            >
              <View style={[styles.locationIcon, selectedLocation === loc.id && styles.locationIconActive]}>
                <MapPin size={18} color={selectedLocation === loc.id ? COLORS.white : COLORS.primary} strokeWidth={2} />
              </View>
              <View style={styles.locationInfo}>
                <Text style={[styles.locationName, selectedLocation === loc.id && styles.locationNameActive]}>
                  {loc.name}
                </Text>
                <Text style={styles.locationAddress}>{loc.address}</Text>
              </View>
              <View style={[styles.radio, selectedLocation === loc.id && styles.radioActive]}>
                {selectedLocation === loc.id && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}

          {/* Date Picker */}
          <View style={styles.dateSection}>
            <View style={styles.dateSectionHeader}>
              <Calendar size={18} color={COLORS.neutral700} strokeWidth={2} />
              <Text style={styles.sectionTitle}>Available Dates</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesScroll}>
              {APPOINTMENT_SLOTS.map(slot => (
                <TouchableOpacity
                  key={slot.date}
                  style={[styles.dateChip, selectedDate === slot.date && styles.dateChipActive]}
                  onPress={() => { setSelectedDate(slot.date); setSelectedTime(''); setError(''); }}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.dateChipDay, selectedDate === slot.date && styles.dateChipTextActive]}>
                    {DAYS_OF_WEEK[new Date(slot.date).getDay()]}
                  </Text>
                  <Text style={[styles.dateChipNum, selectedDate === slot.date && styles.dateChipTextActive]}>
                    {new Date(slot.date).getDate()}
                  </Text>
                  <Text style={[styles.dateChipMonth, selectedDate === slot.date && styles.dateChipTextActive]}>
                    {MONTHS[new Date(slot.date).getMonth()]}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Time Slots */}
          {selectedDate && availableSlots && (
            <View>
              <Text style={styles.sectionTitle}>Available Times — {formatDate(selectedDate)}</Text>
              <View style={styles.timesGrid}>
                {availableSlots.slots.map(t => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.timeChip, selectedTime === t && styles.timeChipActive]}
                    onPress={() => { setSelectedTime(t); setError(''); }}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.timeText, selectedTime === t && styles.timeTextActive]}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {!selectedDate && (
            <View style={styles.noDateHint}>
              <Text style={styles.noDateHintText}>Select a date to see available time slots</Text>
            </View>
          )}

          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
      </ScrollView>

      <BottomCTA
        label="Confirm Appointment"
        onPress={handleContinue}
        disabled={!selectedDate || !selectedTime}
        hint={selectedDate && selectedTime ? `${formatDate(selectedDate)} at ${selectedTime}` : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12, marginTop: 4 },
  locationCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1.5, borderColor: COLORS.neutral200, gap: 12 },
  locationCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  locationIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  locationIconActive: { backgroundColor: COLORS.primary },
  locationInfo: { flex: 1 },
  locationName: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral800 },
  locationNameActive: { color: COLORS.primary },
  locationAddress: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.neutral500, marginTop: 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.neutral300, alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: COLORS.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  dateSection: { marginBottom: 20 },
  dateSectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  datesScroll: { marginHorizontal: -4 },
  dateChip: { width: 60, paddingVertical: 12, borderRadius: 14, backgroundColor: COLORS.white, alignItems: 'center', marginHorizontal: 4, borderWidth: 1.5, borderColor: COLORS.neutral200 },
  dateChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dateChipDay: { fontFamily: FONTS.medium, fontSize: 11, color: COLORS.neutral500, marginBottom: 2 },
  dateChipNum: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.neutral800 },
  dateChipMonth: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.neutral500, marginTop: 2 },
  dateChipTextActive: { color: COLORS.white },
  timesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, borderWidth: 1.5, borderColor: COLORS.neutral200, backgroundColor: COLORS.white },
  timeChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },
  timeText: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.neutral700 },
  timeTextActive: { color: COLORS.white },
  noDateHint: { padding: 24, alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, borderWidth: 1, borderColor: COLORS.neutral200, borderStyle: 'dashed' },
  noDateHintText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral400 },
  errorText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.error, marginTop: 8 },
});
