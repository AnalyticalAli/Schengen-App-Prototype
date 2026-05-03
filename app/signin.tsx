import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';
import { FormField } from '@/components/ui/FormField';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export default function SignInScreen() {
  const router = useRouter();
  const { user, loginAsDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { error: err } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (err) {
        setError(err.message);
      } else {
        router.replace('/onboarding/smart-gate');
      }
    } catch (e) {
      setError('An error occurred. Please try again.');
    }
    setLoading(false);
  };

  const handleTestLogin = async () => {
    setLoading(true);
    loginAsDemo();
    router.replace('/onboarding/smart-gate');
    setLoading(false);
  };

  const handleGoogleSignIn = () => {
    Alert.alert('Google Sign In', 'Google authentication would be configured here');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Sign in</Text>
          <Text style={styles.subtitle}>Please login to continue to your account.</Text>

          {error && <View style={styles.errorBanner}><Text style={styles.errorText}>{error}</Text></View>}

          <FormField
            label="Email"
            placeholder="jonas_kahnwald@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={styles.passwordFieldContainer}>
            <Text style={styles.fieldLabel}>Password</Text>
            <View style={styles.passwordInputWrapper}>
              <TextInput
                style={styles.passwordInput}
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholderTextColor={COLORS.neutral400}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                {showPassword ? <Eye size={18} color={COLORS.neutral500} /> : <EyeOff size={18} color={COLORS.neutral500} />}
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.checkboxRow}>
            <TouchableOpacity
              style={[styles.checkbox, keepLoggedIn && styles.checkboxChecked]}
              onPress={() => setKeepLoggedIn(!keepLoggedIn)}
            >
              {keepLoggedIn && <View style={styles.checkboxInner} />}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>Keep me logged in</Text>
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.primaryButtonDisabled]}
            onPress={handleSignIn}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>{loading ? 'Signing in...' : 'Sign in'}</Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignIn} activeOpacity={0.85}>
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.googleButtonText}>Sign in with Google</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Need an account? </Text>
            <TouchableOpacity onPress={() => router.push('/signup')}>
              <Text style={styles.footerLink}>Create one</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.testCredsButton} onPress={handleTestLogin} disabled={loading} activeOpacity={0.7}>
            <Text style={styles.testCredsText}>{loading ? 'Logging in...' : '⚡ Demo Login (auto sign-in)'}</Text>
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
  title: { fontFamily: FONTS.bold, fontSize: 28, color: COLORS.neutral900, marginBottom: 8 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600, marginBottom: 24, lineHeight: 21 },
  errorBanner: { backgroundColor: COLORS.errorLight, borderRadius: 10, padding: 12, marginBottom: 16, borderLeftWidth: 3, borderLeftColor: COLORS.error },
  errorText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.error },
  fieldLabel: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.neutral700, marginBottom: 6 },
  passwordFieldContainer: { marginBottom: 16 },
  passwordInputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: COLORS.neutral200, borderRadius: 10, paddingHorizontal: 14, height: 48, backgroundColor: COLORS.white },
  passwordInput: { flex: 1, fontFamily: FONTS.regular, fontSize: 15, color: COLORS.neutral900 },
  eyeButton: { padding: 8, marginRight: -8 },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 8 },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 1.5, borderColor: COLORS.neutral300, alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkboxInner: { width: 6, height: 6, borderRadius: 2, backgroundColor: COLORS.white },
  checkboxLabel: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral700 },
  primaryButton: { backgroundColor: COLORS.neutral900, borderRadius: 24, height: 52, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  primaryButtonDisabled: { backgroundColor: COLORS.neutral300 },
  primaryButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.white },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.neutral200 },
  dividerText: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral500 },
  googleButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.neutral200, borderRadius: 24, height: 52, gap: 10 },
  googleIcon: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.neutral700 },
  googleButtonText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.neutral800 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, alignItems: 'center' },
  footerText: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.neutral600 },
  footerLink: { fontFamily: FONTS.semiBold, fontSize: 14, color: COLORS.primary },
  testCredsButton: { marginTop: 20, backgroundColor: COLORS.primaryLight, borderRadius: 12, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.primary + '30' },
  testCredsText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.primary },
});
