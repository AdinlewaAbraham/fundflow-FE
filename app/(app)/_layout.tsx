import { Redirect, Stack, router, useNavigation, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';
import { AppState, Modal, View } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import useTheme from '@/hooks/useTheme';
import { getSession } from '@/store/session.store';
import { Session } from '@/interface';
import BioLoginModal from '@/components/ui/BioLoginModal';
import { useUserConfigStore } from '@/store/userConfig.store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const navigation = useNavigation();
  const routesHistory = navigation.getState()?.routes;
  const prevRoute: { params: { screen: string } } = routesHistory[routesHistory.length - 2];
  const [showBioLoginModal, setShowBioLoginModal] = useState(prevRoute?.params?.screen !== 'login');
  const { backgroundLockEnabled } = useUserConfigStore();
  const segments: string[] = useSegments();

  useEffect(() => {
    const bootstrap = async () => {
      setIsLoading(true);
      const session = await getSession();
      setSession(session);
      setIsLoading(false);
    };
    bootstrap();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState !== 'active' && backgroundLockEnabled && !segments.includes('(auth)')) {
        setShowBioLoginModal(true);
      }
    });

    return () => {
      subscription.remove();
    };
  }, [backgroundLockEnabled, segments]);

  const onLayoutRootView = useCallback(async () => {
    if (!isLoading) {
      await SplashScreen.hideAsync();
    }
  }, [isLoading]);

  if (isLoading) {
    return null;
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <Modal visible={showBioLoginModal}>
        <BioLoginModal setShowBioLoginModal={setShowBioLoginModal} />
      </Modal>

      <Stack
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
        initialRouteName="(tabs)"
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="(fund-wallet)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="(send-money)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="receipt/[id]"
          options={{
            title: 'Receipt',
          }}
        />
        <Stack.Screen name="enter-new-pin" options={{ title: 'Enter New Pin' }} />
        <Stack.Screen name="enter-old-pin" options={{ title: 'Enter Old Pin' }} />
        <Stack.Screen name="withdrawal" options={{ title: 'Withdrawal' }} />
        <Stack.Screen name="withdrawal-success" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
}
