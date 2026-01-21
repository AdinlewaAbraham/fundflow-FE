import { Stack, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';
import { View } from 'react-native';
import { useEffect } from 'react';
import useTheme from '@/hooks/useTheme';
import { useUserProfile } from '@/hooks/useUserProfile';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { userProfile } = useUserProfile();
  const { colors } = useTheme();

  useEffect(() => {
    if (userProfile && userProfile?.transactionPinStatus === false) {
      router.push({ pathname: '/enter-old-pin', params: { mode: 'create' } });
    }
  }, [userProfile]);

  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="confirm-transaction"
          options={{
            title: 'Confirm Transaction',
          }}
        />
        <Stack.Screen
          name="enter-amount-to-send"
          options={{
            title: 'Enter Amount To Send',
          }}
        />
        <Stack.Screen
          name="select-account"
          options={{
            title: 'Select Account',
          }}
        />
      </Stack>
    </View>
  );
}
