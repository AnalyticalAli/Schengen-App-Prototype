import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Shield, RefreshCw } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { useApplication } from '@/context/ApplicationContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BottomCTA } from '@/components/ui/BottomCTA';

const OTP_LENGTH = 6;
const DEMO_OTP = '123456';

export default function OTPScreen() {
  const router = useRouter();
  const { application, updateApplication } = useApplication();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef<(TextInput | null)[]>([]);

  const isSchengen = application.flowType === 'schengen';
  const nextRoute = isSchengen ? '/schengen/travelers' : '/single/travelers';

  useEffect(() => {
    const interval = setInterval(() => {
      setResendTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');
    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      setError('Please enter the complete 6-digit code.');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    if (code !== DEMO_OTP) {
      setError('Incorrect code. Hint: use 123456');
      return;
    }
    updateApplication({ otpVerified: true });
    router.push(nextRoute as any);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setResendTimer(30);
    setOtp(Array(OTP_LENGTH).fill(''));
    setError('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar
        currentStep={isSchengen ? 8 : 4}
        totalSteps={isSchengen ? 12 : 7}
        title="Verify Contact"
        onBack={() => router.back()}
      />

      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Shield size={36} color={COLORS.primary} strokeWidth={1.5} />
        </View>
        <Text style={styles.title}>Verify Your Contact</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit code to{'\n'}
          <Text style={styles.highlight}>{application.email || application.phone || 'your contact'}</Text>
        </Text>
        <Text style={styles.demoHint}>Demo: use code 123456</Text>

        {/* OTP Inputs */}
        <View style={styles.otpRow}>
          {Array.from({ length: OTP_LENGTH }).map((_, i) => (
            <TextInput
              key={i}
              ref={el => { inputsRef.current[i] = el; }}
              style={[styles.otpInput, otp[i] ? styles.otpInputFilled : null, error ? styles.otpInputError : null]}
              value={otp[i]}
              onChangeText={v => handleChange(v, i)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
              keyboardType="numeric"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Resend */}
        <View style={styles.resendRow}>
          <Text style={styles.resendLabel}>Didn't receive it?</Text>
          <TouchableOpacity onPress={handleResend} disabled={resendTimer > 0} activeOpacity={0.7}>
            <View style={styles.resendBtn}>
              <RefreshCw size={14} color={resendTimer > 0 ? COLORS.neutral400 : COLORS.primary} strokeWidth={2} />
              <Text style={[styles.resendText, resendTimer > 0 && styles.resendTextDisabled]}>
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <BottomCTA
        label="Verify & Continue"
        onPress={handleVerify}
        loading={loading}
        disabled={otp.join('').length < OTP_LENGTH}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 40 },
  iconWrap: { width: 72, height: 72, borderRadius: 36, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontFamily: FONTS.bold, fontSize: 22, color: COLORS.neutral900, marginBottom: 10, textAlign: 'center' },
  subtitle: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600, textAlign: 'center', lineHeight: 22, marginBottom: 8 },
  highlight: { fontFamily: FONTS.semiBold, color: COLORS.primary },
  demoHint: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.neutral400, marginBottom: 32 },
  otpRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  otpInput: { width: 46, height: 56, borderRadius: 12, borderWidth: 2, borderColor: COLORS.neutral200, textAlign: 'center', fontFamily: FONTS.bold, fontSize: 22, color: COLORS.neutral900, backgroundColor: COLORS.neutral50 },
  otpInputFilled: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  otpInputError: { borderColor: COLORS.error },
  errorText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.error, marginBottom: 12, textAlign: 'center' },
  resendRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  resendLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.neutral500 },
  resendBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  resendText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.primary },
  resendTextDisabled: { color: COLORS.neutral400 },
});
