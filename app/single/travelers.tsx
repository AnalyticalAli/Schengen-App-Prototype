import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, User, Trash2, ChevronRight, X } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { useApplication, TravelerData } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { FormField } from '@/components/ui/FormField';

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

export default function TravelersScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ firstName: '', lastName: '', dateOfBirth: '', passportNumber: '', nationality: '' });

  const isSchengen = application.flowType === 'schengen';
  const nextRoute = isSchengen ? '/schengen/review' : '/single/review';
  const currentStep = isSchengen ? 9 : 5;
  const totalSteps = isSchengen ? 12 : 7;

  const travelers = application.travelers;

  const openAddModal = () => {
    setEditingId(null);
    setForm({ firstName: '', lastName: '', dateOfBirth: '', passportNumber: '', nationality: '' });
    setShowModal(true);
  };

  const openEditModal = (t: TravelerData) => {
    setEditingId(t.id);
    setForm({ firstName: t.firstName, lastName: t.lastName, dateOfBirth: t.dateOfBirth, passportNumber: t.passportNumber, nationality: t.nationality });
    setShowModal(true);
  };

  const saveTraveler = () => {
    if (!form.firstName.trim() || !form.lastName.trim()) return;
    if (editingId) {
      const updated = travelers.map(t =>
        t.id === editingId ? { ...t, ...form } : t
      );
      updateApplication({ travelers: updated });
    } else {
      const newTraveler: TravelerData = {
        id: generateId(),
        ...form,
        isPrimary: travelers.length === 0,
      };
      updateApplication({ travelers: [...travelers, newTraveler] });
    }
    setShowModal(false);
  };

  const removeTraveler = (id: string) => {
    updateApplication({ travelers: travelers.filter(t => t.id !== id) });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} title="Travelers" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.sectionTitle}>Who's Traveling?</Text>
              <Text style={styles.sectionSub}>Optional — add co-travelers, or continue with applicant details only</Text>
            </View>
            <TouchableOpacity style={styles.addBtn} onPress={openAddModal} activeOpacity={0.85}>
              <Plus size={18} color={COLORS.white} strokeWidth={2.5} />
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>

          {travelers.length === 0 && (
            <TouchableOpacity style={styles.emptyCard} onPress={openAddModal} activeOpacity={0.8}>
              <View style={styles.emptyIcon}>
                <User size={28} color={COLORS.neutral400} strokeWidth={1.5} />
              </View>
              <Text style={styles.emptyTitle}>No additional travelers</Text>
              <Text style={styles.emptyText}>Tap to add someone, or press Continue below</Text>
            </TouchableOpacity>
          )}

          {travelers.map((t, i) => (
            <TouchableOpacity key={t.id} style={styles.travelerCard} onPress={() => openEditModal(t)} activeOpacity={0.85}>
              <View style={styles.travelerAvatar}>
                <Text style={styles.travelerAvatarText}>{t.firstName.charAt(0)}{t.lastName.charAt(0)}</Text>
              </View>
              <View style={styles.travelerInfo}>
                <View style={styles.travelerNameRow}>
                  <Text style={styles.travelerName}>{t.firstName} {t.lastName}</Text>
                  {t.isPrimary && (
                    <View style={styles.primaryBadge}>
                      <Text style={styles.primaryBadgeText}>Primary</Text>
                    </View>
                  )}
                </View>
                {t.passportNumber ? (
                  <Text style={styles.travelerDetail}>Passport: {t.passportNumber}</Text>
                ) : null}
                {t.nationality ? (
                  <Text style={styles.travelerDetail}>{t.nationality}</Text>
                ) : null}
              </View>
              <TouchableOpacity
                onPress={(e) => { e.stopPropagation(); removeTraveler(t.id); }}
                style={styles.deleteBtn}
                activeOpacity={0.7}
              >
                <Trash2 size={16} color={COLORS.neutral400} strokeWidth={2} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <BottomCTA
        label="Continue to Review"
        onPress={() => router.push(nextRoute as any)}
        hint={
          travelers.length === 0
            ? 'Travelers are optional — continue when ready'
            : `${travelers.length} traveler${travelers.length > 1 ? 's' : ''} added`
        }
      />

      {/* Add Traveler Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalSafe}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{editingId ? 'Edit Traveler' : 'Add Traveler'}</Text>
            <TouchableOpacity onPress={() => setShowModal(false)} style={styles.closeBtn} activeOpacity={0.7}>
              <X size={20} color={COLORS.neutral600} strokeWidth={2} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <View style={styles.modalContent}>
              <FormField label="First Name" required placeholder="As on passport" value={form.firstName} onChangeText={v => setForm(f => ({ ...f, firstName: v }))} />
              <FormField label="Last Name" required placeholder="As on passport" value={form.lastName} onChangeText={v => setForm(f => ({ ...f, lastName: v }))} />
              <FormField label="Date of Birth" placeholder="DD/MM/YYYY" value={form.dateOfBirth} onChangeText={v => setForm(f => ({ ...f, dateOfBirth: v }))} />
              <FormField label="Passport Number" placeholder="e.g. AB1234567" value={form.passportNumber} onChangeText={v => setForm(f => ({ ...f, passportNumber: v.toUpperCase() }))} autoCapitalize="characters" />
              <FormField label="Nationality" placeholder="e.g. American" value={form.nationality} onChangeText={v => setForm(f => ({ ...f, nationality: v }))} />
            </View>
          </ScrollView>
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={[styles.saveTravelerBtn, (!form.firstName.trim() || !form.lastName.trim()) && styles.saveTravelerBtnDisabled]}
              onPress={saveTraveler}
              disabled={!form.firstName.trim() || !form.lastName.trim()}
              activeOpacity={0.85}
            >
              <Text style={styles.saveTravelerText}>{editingId ? 'Save Changes' : 'Add Traveler'}</Text>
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
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.neutral800, marginBottom: 4 },
  sectionSub: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  addBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, gap: 6 },
  addBtnText: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.white },
  emptyCard: { alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 16, padding: 32, borderWidth: 1.5, borderColor: COLORS.neutral200, borderStyle: 'dashed', gap: 8 },
  emptyIcon: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.neutral100, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral600 },
  emptyText: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral400 },
  travelerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2, gap: 12 },
  travelerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  travelerAvatarText: { fontFamily: FONTS.bold, fontSize: 15, color: COLORS.white },
  travelerInfo: { flex: 1 },
  travelerNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  travelerName: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.neutral800 },
  primaryBadge: { backgroundColor: COLORS.primaryLight, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  primaryBadgeText: { fontFamily: FONTS.medium, fontSize: 10, color: COLORS.primary },
  travelerDetail: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500 },
  deleteBtn: { padding: 8 },
  modalSafe: { flex: 1, backgroundColor: COLORS.white },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.neutral100 },
  modalTitle: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.neutral900 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.neutral100, alignItems: 'center', justifyContent: 'center' },
  modalScroll: { flex: 1 },
  modalContent: { padding: 20 },
  modalFooter: { padding: 20, borderTopWidth: 1, borderTopColor: COLORS.neutral100 },
  saveTravelerBtn: { backgroundColor: COLORS.primary, borderRadius: 14, height: 52, alignItems: 'center', justifyContent: 'center' },
  saveTravelerBtnDisabled: { backgroundColor: COLORS.neutral300 },
  saveTravelerText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
});
