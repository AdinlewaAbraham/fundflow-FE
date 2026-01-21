import { Modal, ScrollView, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import AppCodeField from '@/components/ui/CodeField';
import { Stack, router, useLocalSearchParams, useNavigation } from 'expo-router';
import useTheme from '@/hooks/useTheme';
import Button from '@/components/Button';
import { Text } from '@/components/Text';
import { PinScreenParams } from '@/interface';
import usePinVerification from '@/hooks/usePinVerification';
import { useUserProfile } from '@/hooks/useUserProfile';
import BioLoginModal from '@/components/ui/BioLoginModal';
import Spacing from '@/constants/Spacing';

const EnterOldPin = () => {
  const { redirectURL, mode } = useLocalSearchParams<{
    redirectURL: string;
    mode: PinScreenParams['mode'];
  }>();
  const { colors } = useTheme();
  const [value, setValue] = useState('');
  const [showBioLoginModal, setShowBioLoginModal] = useState(false);
  const [password, setPassword] = useState('');
  const { verifyPin, isVerifyingPin, incorrectPin } = usePinVerification();
  const isUpdateMode = mode === 'update';
  const { userProfile } = useUserProfile();
  const navigation = useNavigation();
  const userId = userProfile?._id;

  useEffect(() => {
    if (!isUpdateMode && userProfile?.transactionPinStatus === false) {
      setShowBioLoginModal(true);
    }
  }, [isUpdateMode, userProfile?.transactionPinStatus]);

  const proceedToNewPin = () => {
    const routesHistory = navigation.getState()?.routes;
    const prevRouteName = redirectURL || routesHistory?.[routesHistory.length - 2]?.name;
    router.push({
      pathname: '/(app)/enter-new-pin',
      params: { mode, redirectURL: prevRouteName, oldPin: value, password },
    });
  };

  const handleVerifyPin = async () => {
    if (!userId) return;
    const isSuccess = await verifyPin(value);
    if (isSuccess) {
      proceedToNewPin();
    }
  };
  const handleConfirmPress = () => {
    if (isUpdateMode) {
      handleVerifyPin();
    } else {
      proceedToNewPin();
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: isUpdateMode ? 'Change PIN' : 'Create PIN' }} />

      <Modal visible={showBioLoginModal}>
        <BioLoginModal
          setShowBioLoginModal={setShowBioLoginModal}
          setPass={setPassword}
          header="Enter password to set PIN"
          disableBiometrics
          showCloseButton
        />
      </Modal>

      <ScrollView style={{ paddingHorizontal: Spacing.lg }}>
        <Text style={{ textAlign: 'center', paddingTop: 20 }}>{isUpdateMode ? 'Enter your old PIN' : 'Set PIN'}</Text>
        <KeyboardAwareScrollView>
          {incorrectPin && <Text style={{ color: colors.error, textAlign: 'center' }}>incorrect pin</Text>}
          <AppCodeField {...{ value, setValue }} />

          <Button
            onPress={handleConfirmPress}
            style={{ marginVertical: 50, alignSelf: 'center' }}
            disabled={!userId || value.length < 4}
            loading={isVerifyingPin}
            mode="contained"
          >
            Next
          </Button>
        </KeyboardAwareScrollView>
      </ScrollView>
    </>
  );
};

export default EnterOldPin;

const styles = StyleSheet.create({});
