import { useEffect } from 'react';
import { Stack, useRouter, useRootNavigationState } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { ApplicationProvider } from '@/context/ApplicationContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';

SplashScreen.preventAutoHideAsync();

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, initialized } = useAuth();
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();

  useEffect(() => {
    if (!initialized || !rootNavigationState?.key) return;

    if (!user) {
      router.replace('/signin');
    }
  }, [user, initialized, rootNavigationState?.key]);

  return <>{children}</>;
}

export default function RootLayout() {
  useFrameworkReady();

  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AuthProvider>
      <ApplicationProvider>
        <AuthGate>
          <Stack screenOptions={{ headerShown: false }}>
            {/* Auth */}
            <Stack.Screen name="signin" />
            <Stack.Screen name="signup" />

            {/* Onboarding */}
            <Stack.Screen name="onboarding/smart-gate" />
            <Stack.Screen name="onboarding/location-permission" />
            <Stack.Screen name="onboarding/notification-permission" />
            <Stack.Screen name="onboarding/start" />
            <Stack.Screen name="onboarding/travel-profile" />
            <Stack.Screen name="onboarding/destinations" />
            <Stack.Screen name="onboarding/destination-confirm" />
            <Stack.Screen name="onboarding/explore-path/where" />
            <Stack.Screen name="onboarding/explore-path/purpose" />
            <Stack.Screen name="onboarding/explore-path/timeline" />
            <Stack.Screen name="onboarding/eligibility" />
            <Stack.Screen name="onboarding/eligibility-result" />
            <Stack.Screen name="onboarding/passport-upload" />
            <Stack.Screen name="onboarding/passport-confirm" />
            <Stack.Screen name="onboarding/success" />

            {/* Dashboard */}
            <Stack.Screen name="home" />
            <Stack.Screen name="explore" />
            <Stack.Screen name="docs" />
            <Stack.Screen name="profile" />

            {/* Visa Application Flows */}
            <Stack.Screen name="applications" />
            <Stack.Screen name="notifications" />
            <Stack.Screen name="single/[country]" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/form" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/appointment" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/otp" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/travelers" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/review" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/payment" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="single/success" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/destination" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/dates" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/countries" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/summary" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/form" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/appointment" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/otp" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/travelers" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/review" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/payment" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="schengen/success" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="dark" />
        </AuthGate>
      </ApplicationProvider>
    </AuthProvider>
  );
}
