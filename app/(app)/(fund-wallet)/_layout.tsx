import { Redirect, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';
import { View } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import useTheme from '@/hooks/useTheme';
import { getSession } from '@/store/session.store';
import { Session } from '@/interface';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="enter-fund-amount"
        options={{ 
          title: 'Fund Wallet',
        }}
      />
      <Stack.Screen
        name="fund-wallet-payment-modal"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="fund-wallet-success"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
