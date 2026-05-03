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
import { CreditCard, Lock, CircleCheck as CheckCircle } from 'lucide-react-native';
import { COLORS, FONTS, VISA_FEE, SERVICE_FEE } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';
import { FormField } from '@/components/ui/FormField';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
  { id: 'apple', label: 'Apple Pay', icon: '🍎' },
];

export default function PaymentScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [method, setMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isSchengen = application.flowType === 'schengen';
  const nextRoute = isSchengen ? '/schengen/success' : '/single/success';
  const currentStep = isSchengen ? 11 : 7;
  const totalSteps = isSchengen ? 12 : 7;

  const numTravelers = application.travelers.length || 1;
  const visaFeePerPerson = application.destinationCountry?.fee || VISA_FEE;
  const totalAmount = (visaFeePerPerson + SERVICE_FEE) * numTravelers;

  const formatCard = (v: string) => {
    const nums = v.replace(/\D/g, '').slice(0, 16);
    return nums.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (v: string) => {
    const nums = v.replace(/\D/g, '').slice(0, 4);
    if (nums.length >= 2) return nums.slice(0, 2) + '/' + nums.slice(2);
    return nums;
  };

  const handlePay = async () => {
    const newErrors: Record<string, string> = {};
    if (method === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Enter a valid 16-digit card number';
      if (expiry.length < 5) newErrors.expiry = 'Enter expiry as MM/YY';
      if (cvv.length < 3) newErrors.cvv = 'CVV must be 3-4 digits';
      if (!cardName.trim()) newErrors.cardName = 'Name on card is required';
    }
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    updateApplication({ paymentStatus: 'paid' });
    router.push(nextRoute as any);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} title="Payment" onBack={() => router.back()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          {/* Amount Summary */}
          <View style={styles.amountCard}>
            <View>
              <Text style={styles.amountLabel}>Total Due</Text>
              <Text style={styles.amountValue}>€{totalAmount}</Text>
              <Text style={styles.amountSub}>{numTravelers} traveler{numTravelers > 1 ? 's' : ''} · {isSchengen ? 'Schengen' : application.destinationCountry?.name} visa</Text>
            </View>
            <View style={styles.secureBadge}>
              <Lock size={14} color={COLORS.success} strokeWidth={2} />
              <Text style={styles.secureText}>Secure</Text>
            </View>
          </View>

          {/* Payment Methods */}
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.methodsRow}>
            {PAYMENT_METHODS.map(m => (
              <TouchableOpacity
                key={m.id}
                style={[styles.methodCard, method === m.id && styles.methodCardActive]}
                onPress={() => setMethod(m.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.methodIcon}>{m.icon}</Text>
                <Text style={[styles.methodLabel, method === m.id && styles.methodLabelActive]} numberOfLines={2}>
                  {m.label}
                </Text>
                {method === m.id && (
                  <View style={styles.methodCheck}>
                    <CheckCircle size={14} color={COLORS.primary} fill={COLORS.primaryLight} strokeWidth={2} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Card Details */}
          {method === 'card' && (
            <View style={styles.cardForm}>
              <FormField
                label="Card Number"
                required
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChangeText={v => setCardNumber(formatCard(v))}
                keyboardType="numeric"
                maxLength={19}
                error={errors.cardNumber}
              />
              <View style={styles.cardRow}>
                <View style={styles.cardHalf}>
                  <FormField
                    label="Expiry Date"
                    required
                    placeholder="MM/YY"
                    value={expiry}
                    onChangeText={v => setExpiry(formatExpiry(v))}
                    keyboardType="numeric"
                    maxLength={5}
                    error={errors.expiry}
                  />
                </View>
                <View style={styles.cardHalf}>
                  <FormField
                    label="CVV"
                    required
                    placeholder="123"
                    value={cvv}
                    onChangeText={v => setCvv(v.replace(/\D/g, '').slice(0, 4))}
                    keyboardType="numeric"
                    maxLength={4}
                    error={errors.cvv}
                    secureTextEntry
                  />
                </View>
              </View>
              <FormField
                label="Name on Card"
                required
                placeholder="As printed on card"
                value={cardName}
                onChangeText={setCardName}
                autoCapitalize="words"
                error={errors.cardName}
              />
            </View>
          )}

          {method !== 'card' && (
            <View style={styles.altPaymentNote}>
              <Text style={styles.altPaymentText}>
                You'll be redirected to complete payment via {PAYMENT_METHODS.find(m => m.id === method)?.label}.
              </Text>
            </View>
          )}

          {/* Security Note */}
          <View style={styles.securityNote}>
            <Lock size={14} color={COLORS.neutral500} strokeWidth={2} />
            <Text style={styles.securityNoteText}>
              256-bit SSL encryption. Your payment info is never stored on our servers.
            </Text>
          </View>
        </View>
      </ScrollView>

      <BottomCTA
        label={`Pay €${totalAmount}`}
        onPress={handlePay}
        loading={loading}
        variant="success"
        hint="Payment is processed securely. Non-refundable."
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flex: 1, backgroundColor: COLORS.neutral50 },
  content: { padding: 20 },
  amountCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: 16, padding: 20, marginBottom: 24 },
  amountLabel: { fontFamily: FONTS.regular, fontSize: 12, color: 'rgba(255,255,255,0.75)', marginBottom: 4 },
  amountValue: { fontFamily: FONTS.bold, fontSize: 32, color: COLORS.white, marginBottom: 4 },
  amountSub: { fontFamily: FONTS.regular, fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  secureBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.successLight, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, gap: 5 },
  secureText: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.success },
  sectionTitle: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.neutral800, marginBottom: 12 },
  methodsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  methodCard: { flex: 1, alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 12, padding: 12, borderWidth: 1.5, borderColor: COLORS.neutral200, gap: 6, position: 'relative' },
  methodCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  methodIcon: { fontSize: 22 },
  methodLabel: { fontFamily: FONTS.medium, fontSize: 11, color: COLORS.neutral600, textAlign: 'center' },
  methodLabelActive: { color: COLORS.primary },
  methodCheck: { position: 'absolute', top: 6, right: 6 },
  cardForm: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: COLORS.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  cardRow: { flexDirection: 'row', gap: 12 },
  cardHalf: { flex: 1 },
  altPaymentNote: { backgroundColor: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: COLORS.neutral200, alignItems: 'center' },
  altPaymentText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral600, textAlign: 'center', lineHeight: 20 },
  securityNote: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12, backgroundColor: COLORS.neutral100, borderRadius: 10 },
  securityNoteText: { flex: 1, fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral500, lineHeight: 18 },
});
