import { ScrollView, StyleSheet, View } from 'react-native';
import React, { useCallback, useRef, useState } from 'react';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import UserProfileDetails from '@/components/ui/sendMoney/UserProfileDetails';
import { useTransactionStore } from '@/store/transaction.store';
import Button from '@/components/Button';
import ErrorBottomSheet from '@/components/ui/ErrorBottomSheet';
import CurrencyInput from '@/components/ui/CurrencyInput';
import { PaymentDetails } from '@/interface';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { calculateCharge } from '@/utils';
import { useUserProfile } from '@/hooks/useUserProfile';
import { router } from 'expo-router';
import Spacing from '@/constants/Spacing';
import TextInput from '@/components/TextInput';
import { Text } from '@/components/Text';

const EnterAmountToSend = () => {
  const { paymentDetails, setPaymentDetails } = useTransactionStore();

  const [customTransactionErrorMessage, setCustomTransactionErrorMessage] = useState('');
  const { userProfile } = useUserProfile();

  const errorBottomSheetRef = useRef<BottomSheetModal>(null);

  const openErrorBottomSheet = useCallback(() => {
    errorBottomSheetRef.current?.present();
  }, []);

  const handleNarrationChange = useCallback((narration: string) => {
    setPaymentDetails((prevState) => {
      if (!prevState) return prevState;
      const newPaymentDetails: PaymentDetails = {
        ...prevState,
        narration,
      };

      return newPaymentDetails;
    });
  }, []);

  const handleAmountChange = useCallback((value: string) => {
    setPaymentDetails((prevState) => {
      if (!prevState) return prevState;
      const newPaymentDetails: PaymentDetails = {
        ...prevState,
        amount: parseFloat(value),
      };

      return newPaymentDetails;
    });
  }, []);

  const handleInsufficientBalanceError = useCallback(() => {
    setCustomTransactionErrorMessage('Your transaction was unsuccessful due to insufficient balance.');
    openErrorBottomSheet();
  }, [openErrorBottomSheet]);

  const handleNext = useCallback(() => {
    if (!paymentDetails?.amount || !userProfile) {
      setCustomTransactionErrorMessage('Could not retrieve balance details.');
      openErrorBottomSheet();
      return;
    }

    const { amount } = paymentDetails;

    const totalTransferAmount = amount + calculateCharge(amount);

    if (totalTransferAmount > userProfile.balance) {
      handleInsufficientBalanceError();
      return;
    }

    router.push('/(app)/(send-money)/confirm-transaction');
  }, [paymentDetails, openErrorBottomSheet, handleInsufficientBalanceError]);

  return (
    <View>
      <ScrollView>
        <KeyboardAwareScrollView>
          <View style={styles.formContainer}>
            <UserProfileDetails
              phoneNumber={paymentDetails?.receiverNumber}
              userName={paymentDetails?.receiverUserName}
            />

            <CurrencyInput
              handleAmountChange={handleAmountChange}
              value={paymentDetails?.amount ? paymentDetails.amount.toString() : '0'}
            />

            <Text style={{ paddingBottom: 3 }}>Narration</Text>
            <TextInput placeholder="What is this for?" onChangeText={handleNarrationChange} />

            <Button disabled={!paymentDetails?.amount} onPress={handleNext} mode="contained" style={styles.button}>
              Send
            </Button>
          </View>
        </KeyboardAwareScrollView>
      </ScrollView>

      <ErrorBottomSheet message={customTransactionErrorMessage} ref={errorBottomSheetRef} error={undefined} />
    </View>
  );
};

export default EnterAmountToSend;

const styles = StyleSheet.create({
  formContainer: {
    padding: Spacing.lg,
  },
  button: {
    marginTop: 100,
  },
});
