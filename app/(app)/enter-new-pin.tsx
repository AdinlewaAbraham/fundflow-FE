import { StyleSheet, Text, View, ScrollView, Alert } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import Spinner from '@/components/Spinner';
import { Stack, router, useLocalSearchParams, useNavigationContainerRef } from 'expo-router';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import Button from '@/components/Button';
import AppBottomSheet from '@/components/BottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LottieView from 'lottie-react-native';
import AppCodeField from '@/components/ui/CodeField';
import { PinScreenParams } from '@/interface';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useQuery } from '@tanstack/react-query';
import { setUserTransactionPin, updateUserTransactionPin } from '@/services/user';
import Spacing from '@/constants/Spacing';
import useTheme from '@/hooks/useTheme';
import { StackActions } from '@react-navigation/native';

const EnterNewPin = () => {
  const { colors } = useTheme();
  const [value, setValue] = useState('');
  const bottomSheetModalSuccess = useRef<BottomSheetModal>(null);
  const { redirectURL, mode, oldPin, password } = useLocalSearchParams<{
    redirectURL: string;
    mode: PinScreenParams['mode'];
    oldPin: string;
    password: string;
  }>();

  const { refetch: refetchUserProfile, userProfile } = useUserProfile();

  const isUpdateMode = mode === 'update';
  const rootNavigation = useNavigationContainerRef();
  const handleDismiss = () => {
    bottomSheetModalSuccess.current?.close();
    rootNavigation.dispatch(StackActions.popToTop());
    router.push('/(app)/(tabs)/');
    if (redirectURL) {
      setTimeout(() => {
        router.push(redirectURL as any);
      }, 0);
    }
  };

  const updateTransactionPinFunc = async () => {
    if (!userProfile || !oldPin) {
      return;
    }
    return (
      (await updateUserTransactionPin({
        newPin: value,
        oldPin: oldPin,
      })) ?? true
    );
  };

  const createPinFunc = async () => {
    if (!userProfile) {
      return;
    }
    return (await setUserTransactionPin({ pin: value, password })) ?? true;
  };

  const {
    isLoading: isUpdatingPin,
    isSuccess: isUpdatePinSuccess,
    error: updatePinError,
    refetch: updatePin,
  } = useQuery({
    queryFn: updateTransactionPinFunc,
    queryKey: ['updateTransactionPin'],
    enabled: false,
    gcTime: 0,
  });

  const {
    isLoading: isCreatingPin,
    isSuccess: isCreatePinSuccess,
    error: createPinError,
    refetch: createPin,
  } = useQuery({
    queryFn: createPinFunc,
    queryKey: ['createTransactionPin'],
    enabled: false,
    gcTime: 0,
  });

  useEffect(() => {
    if (createPinError) {
      Alert.alert('Error Creating pin', createPinError.message);
    }
    if (updatePinError) {
      Alert.alert('Error Updating pin', updatePinError.message);
    }
  }, [updatePinError, createPinError]);

  useEffect(() => {
    if (isCreatePinSuccess) {
      if (userProfile) userProfile.transactionPinStatus = true;
      refetchUserProfile();
    }
    if (isUpdatePinSuccess || isCreatePinSuccess) {
      bottomSheetModalSuccess.current?.present();
    }
  }, [isUpdatePinSuccess, isCreatePinSuccess]);

  useEffect(() => {
    if (!oldPin) {
      router.replace('/(app)/enter-old-pin');
    }

    return () => {};
  }, []);

  const handleConfirmPress = () => {
    if (isUpdateMode && oldPin === value) {
      Alert.alert('Error', 'New PIN cannot be the same as old PIN. Please choose a different PIN.');
      return;
    } else if (!isUpdateMode && oldPin !== value) {
      Alert.alert('Error', 'Old PIN does not match. Please enter the correct old PIN.');
      return;
    }

    isUpdateMode ? updatePin() : createPin();
  };

  return (
    <>
      <Spinner visible={isUpdatingPin || isCreatingPin} />
      <Stack.Screen options={{ title: isUpdateMode ? 'Change PIN' : 'Create PIN' }} />

      <ScrollView style={{ paddingHorizontal: Spacing.lg }}>
        <Text style={{ textAlign: 'center', paddingTop: 20 }}>
          {isUpdateMode ? 'Enter your new PIN' : 'Confirm PIN'}
        </Text>
        <KeyboardAwareScrollView>
          <AppCodeField {...{ value, setValue }} />
          <Button
            onPress={handleConfirmPress}
            style={{ marginVertical: 50 }}
            disabled={value.length < 4 || isUpdatingPin || isCreatingPin}
            mode="contained"
          >
            Confirm
          </Button>
        </KeyboardAwareScrollView>
      </ScrollView>

      <AppBottomSheet ref={bottomSheetModalSuccess} snapPoints={['50%']} onDismiss={handleDismiss}>
        <View style={{ paddingHorizontal: Spacing.lg }}>
          <LottieView
            style={{
              width: 150,
              height: 150,
              alignSelf: 'center',
              marginTop: 10,
            }}
            autoPlay
            source={require('../../assets/animation/successCheckMark.json')}
          />
          <View style={{ width: '60%', marginTop: 20, alignSelf: 'center' }}>
            <Text
              style={{
                fontSize: 14,
                textAlign: 'center',
              }}
            >
              You have successfully {isUpdateMode ? 'reset your PIN' : 'created a PIN'}
            </Text>
          </View>
          <Button
            style={{ marginVertical: 50, alignSelf: 'center', backgroundColor: colors.primary }}
            onPress={handleDismiss}
            mode="contained"
          >
            {redirectURL ? 'Continue' : 'Back to My Account'}
          </Button>
        </View>
      </AppBottomSheet>
    </>
  );
};

export default EnterNewPin;

const styles = StyleSheet.create({});
