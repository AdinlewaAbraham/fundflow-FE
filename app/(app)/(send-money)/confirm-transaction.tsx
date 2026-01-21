import { StyleSheet, ScrollView, View } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReceiptItem from '@/components/ui/ReceiptItem';
import Button from '@/components/Button';
import { useTransactionStore } from '@/store/transaction.store';
import Spinner from '@/components/Spinner';
import AppBottomSheet from '@/components/BottomSheet';
import ErrorBottomSheet from '@/components/ui/ErrorBottomSheet';
import { formatBalanceAmount, calculateCharge } from '@/utils';
import { Text } from '@/components/Text';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useUserProfile } from '@/hooks/useUserProfile';
import usePinVerification from '@/hooks/usePinVerification';
import { useTransferMoney } from '@/hooks/useTransferMoney';
import LottieView from 'lottie-react-native';
import Spacing from '@/constants/Spacing';
import TransferPinBottomSheet from '../../../components/ui/transaction/TransferPinBottomSheet';
import { router, useNavigationContainerRef } from 'expo-router';
import { CommonActions, StackActions } from '@react-navigation/native';
import useTheme from '@/hooks/useTheme';

const ConfirmTransaction = () => {
  const { colors } = useTheme();
  const { userProfile } = useUserProfile();
  const { paymentDetails } = useTransactionStore();

  const [pin, setPin] = useState('');
  const [customTransactionErrorMessage, setCustomTransactionErrorMessage] = useState('');
  const [isTransferSuccessful, setIsTransferSuccessful] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const bottomSheetModalRefDetails = useRef<BottomSheetModal>(null);
  const bottomSheetModalSuccess = useRef<BottomSheetModal>(null);
  const errorBottomSheetRef = useRef<BottomSheetModal>(null);

  const openBottomSheet = () => bottomSheetModalRefDetails.current?.present();
  const handleDismiss = () => bottomSheetModalRefDetails.current?.close();
  const openSuccessBottomSheet = () => bottomSheetModalSuccess.current?.present();
  const closeSuccessBottomSheet = () => bottomSheetModalSuccess.current?.dismiss();
  const openErrorBottomSheet = () => errorBottomSheetRef.current?.present();

  const handleSuccess = useCallback((transactionId: string) => {
    setTransactionId(transactionId);
    setIsTransferSuccessful(true);
    handleDismiss();
    openSuccessBottomSheet();
  }, []);

  const { verifyPin, incorrectPin, isVerifyingPin, resetUsePinVerificationState } = usePinVerification();

  const {
    refetch: transferMoney,
    isFetching: isTransferring,
    error: transferError,
  } = useTransferMoney({
    onTransferRequestSuccess: handleSuccess,
    pin,
  });

  const execTransaction = useCallback(async () => {
    if (!userProfile || !pin) {
      setCustomTransactionErrorMessage('Could not retrieve balance details.');
      openErrorBottomSheet();
      return;
    }

    const isSuccess = await verifyPin(pin);
    if (!isSuccess) {
      return;
    }

    handleDismiss();
    transferMoney();
  }, [userProfile, pin, verifyPin]);

  useEffect(() => {
    if (transferError) {
      openErrorBottomSheet();
    }
  }, [transferError]);

  const amount = paymentDetails?.amount ?? 0;

  const handleContinue = () => {
    const amount = paymentDetails?.amount;
    setCustomTransactionErrorMessage('');

    if (!amount || !userProfile) {
      setCustomTransactionErrorMessage('Could not retrieve balance details.');
      openErrorBottomSheet();
      return;
    }

    const totalTransferAmount = amount + calculateCharge(amount);
    if (totalTransferAmount > userProfile.balance) {
      setCustomTransactionErrorMessage('Your transaction was unsuccessful due to insufficient balance.');
      openErrorBottomSheet();
      return;
    }

    openBottomSheet();
  };

  const rootNavigation = useNavigationContainerRef();
  const resetStack = () => {
    rootNavigation.dispatch(StackActions.popToTop());
    router.replace('/(app)');
    setTimeout(() => {
      router.push({
        pathname: '/(app)/receipt/[id]',
        params: { id: transactionId },
      });
    }, 0);
  };

  return (
    <View style={{ flex: 1 }}>
      <Spinner visible={isTransferring || isVerifyingPin} />

      <ScrollView>
        <View
          style={{
            justifyContent: 'space-between',
            flex: 1,
            padding: Spacing.lg,
          }}
        >
          <View>
            <ReceiptItem title="Credit Account" content={paymentDetails?.receiverNumber} />
            <ReceiptItem title="Account Name" content={paymentDetails?.receiverUserName} />
            <ReceiptItem title="Amount" content={formatBalanceAmount(amount)} />
            <ReceiptItem title="Charges" content={formatBalanceAmount(calculateCharge(amount))} />
          </View>
          {!isTransferSuccessful && (
            <Button onPress={handleContinue} mode="contained" style={styles.button}>
              Continue
            </Button>
          )}
        </View>
      </ScrollView>

      <AppBottomSheet ref={bottomSheetModalSuccess} snapPoints={['45%']} onDismiss={resetStack}>
        <LottieView
          style={{
            width: 150,
            height: 150,
            alignSelf: 'center',
            marginTop: 10,
          }}
          autoPlay
          source={require('../../../assets/animation/successCheckMark.json')}
        />
        <View style={{ width: '60%', marginTop: 20, alignSelf: 'center' }} testID="success-bottom-sheet">
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
            }}
          >
            You have successfully sent {formatBalanceAmount(paymentDetails?.amount ? paymentDetails.amount : 0)} to{' '}
            {paymentDetails?.receiverUserName}.
          </Text>
        </View>

        <Button
          style={{
            marginVertical: 50,
            width: '90%',
            alignSelf: 'center',
            backgroundColor: colors.primary,
          }}
          onPress={closeSuccessBottomSheet}
          textColor={colors.onPrimary}
        >
          Generate Receipt
        </Button>
      </AppBottomSheet>

      {!isTransferSuccessful && (
        <TransferPinBottomSheet
          ref={bottomSheetModalRefDetails}
          isLoading={isTransferring}
          handlePress={execTransaction}
          {...{ value: pin, setValue: setPin, incorrectPin, paymentDetails, resetUsePinVerificationState }}
        />
      )}

      <ErrorBottomSheet error={transferError} message={customTransactionErrorMessage} ref={errorBottomSheetRef} />
    </View>
  );
};

export default ConfirmTransaction;

const styles = StyleSheet.create({ button: { marginTop: 100 } });
