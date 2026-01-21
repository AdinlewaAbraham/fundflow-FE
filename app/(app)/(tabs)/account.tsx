import { ScrollView, StyleSheet, ToastAndroid, View } from 'react-native';
import React, { useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { formatBalanceAmount } from '@/utils';
import Avatar from '@/components/Avatar';
import { useUserProfile } from '@/hooks/useUserProfile';
import Button from '@/components/Button';
import { useUserConfigStore } from '@/store/userConfig.store';
import { OptionProps } from '@/interface';
import OptionList from '@/components/ui/OptionsList';
import Spacing from '@/constants/Spacing';
import * as LocalAuthentication from 'expo-local-authentication';
import { removeSession } from '@/store/session.store';
import authenticatedGraphqlClient from '@/api/graphqlClient';
import { useTransactionStore } from '@/store/transaction.store';

const AccountHeader = () => {
  const { userProfile } = useUserProfile();

  return (
    <View
      style={{
        flexDirection: 'column',
        gap: 20,
        padding: Spacing.lg,
        justifyContent: 'space-between',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View>
          <Text
            style={{
              fontWeight: '600',
            }}
            variant="h4"
            allowFontScaling={false}
          >
            My Account
          </Text>
          <Text
            style={{
              textTransform: 'capitalize',
            }}
            variant="h2"
          >
            {userProfile?.fullname}
          </Text>
        </View>
        <Avatar size={60} />
      </View>
      <View
        style={{
          gap: 5,
        }}
      >
        <Text
          style={{
            textAlign: 'center',
          }}
          variant="h5"
        >
          Available Balance
        </Text>

        <View style={{ flexDirection: 'row', gap: 5, justifyContent: 'center' }}>
          <Text
            style={{
              textAlign: 'center',
              fontWeight: '600',
            }}
            variant="h4"
          >
            {formatBalanceAmount(userProfile?.balance as number)}
          </Text>
        </View>
        <Button
          style={{ width: '80%', alignSelf: 'center', marginTop: 20 }}
          onPress={() => {
            router.push('/(app)/(fund-wallet)/enter-fund-amount');
          }}
          mode="contained"
        >
          Fund Balance
        </Button>
      </View>
    </View>
  );
};

export default function Account() {
  const { setBackgroundLockEnabled, setEnableBiometric, backgroundLockEnabled, enableBiometric } = useUserConfigStore();
  const { userProfile } = useUserProfile();
  const { setPaymentDetails, setTransactions } = useTransactionStore();

  const backgroundLockToggle = useCallback(() => {
    setBackgroundLockEnabled((prevState) => !prevState);
  }, [setBackgroundLockEnabled]);
  const biometricsToggle = useCallback(async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    if (!compatible) {
      const message = 'Biometrics not available on this device';
      ToastAndroid.showWithGravityAndOffset(message, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);
      throw new Error(message);
    }

    const enrolledTypes = await LocalAuthentication.getEnrolledLevelAsync();
    if (enrolledTypes === LocalAuthentication.SecurityLevel.NONE) {
      const message = 'No biometrics enrolled on this device';
      ToastAndroid.showWithGravityAndOffset(message, ToastAndroid.LONG, ToastAndroid.BOTTOM, 25, 50);
      throw new Error(message);
    }
    setEnableBiometric((prevState) => !prevState);
  }, [setEnableBiometric]);

  const onLogout = useCallback(() => {
    removeSession();
    setPaymentDetails(null);
    setTransactions([]);
    authenticatedGraphqlClient.clearStore();
    router.push('/login');
  }, []);
  const optionProps: OptionProps[] = [
    {
      type: 'switch',
      icon: 'finger-print-sharp',
      onToggle: backgroundLockToggle,
      isSwitchOn: backgroundLockEnabled,
      title: 'Background Access Lock',
    },
    {
      type: 'switch',
      icon: 'finger-print-sharp',
      onToggle: biometricsToggle,
      isSwitchOn: enableBiometric,
      title: 'Enable Biometric Login',
    },
    {
      type: 'navigator',
      destination: '/(app)/enter-old-pin',
      destinationParams: { mode: userProfile?.transactionPinStatus ? 'update' : 'create' },
      icon: 'lock-closed-outline',
      title: `${userProfile?.transactionPinStatus ? 'Change' : 'Create'} Passcode`,
    },
    {
      type: 'dangerButton',
      icon: 'log-out-outline',
      onProceed: onLogout,
      title: 'Log Out',
      warningActionButtonText: 'Log out',
      warningDescription: 'Are you sure you want to log out',
      warningIcon: 'log-out',
    },
  ];

  return (
    <SafeAreaView>
      <AccountHeader />
      <ScrollView style={{ paddingVertical: Spacing.md }}>
        <OptionList optionsList={optionProps} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  switch: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
});
