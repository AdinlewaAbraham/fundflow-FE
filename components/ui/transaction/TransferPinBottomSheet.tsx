import { View } from 'react-native';
import React, { forwardRef, useEffect, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { PaymentDetails } from '../../../interface';
import AppBottomSheet from '@/components/BottomSheet';
import { formatBalanceAmount } from '@/utils';
import Button from '@/components/Button';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import Spacing from '@/constants/Spacing';
import useTheme from '@/hooks/useTheme';
import AppCodeField from '@/components/ui/CodeField';
import { Text } from '@/components/Text';

type Props = {
  paymentDetails: PaymentDetails | null;
  incorrectPin: boolean;
  isLoading: boolean;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  handlePress: () => void;
  resetUsePinVerificationState: () => void;
};

const TransferPinBottomSheet = forwardRef<BottomSheetModal, Props>(
  ({ paymentDetails, incorrectPin, isLoading, value, setValue, handlePress, resetUsePinVerificationState }, ref) => {
    const { colors } = useTheme();

    const handleDismiss = () => {
      setValue('');
      resetUsePinVerificationState();
    };

    const formattedAmount = formatBalanceAmount(paymentDetails?.amount ?? 0);

    return (
      <KeyboardAwareScrollView>
        <AppBottomSheet ref={ref} snapPoints={['45%']} onDismiss={handleDismiss}>
          <View testID="pin-entry-bottom-sheet" style={{ paddingHorizontal: Spacing.lg }}>
            <View style={{ width: '80%', marginTop: 20, alignSelf: 'center' }}>
              <Text
                style={{
                  fontSize: 14,
                  textAlign: 'center',
                }}
              >
                You are about to send{' '}
                <Text
                  style={{
                    fontSize: 14,
                    textAlign: 'center',
                    fontWeight: '700',
                  }}
                >
                  {formattedAmount}
                </Text>{' '}
                to {paymentDetails?.receiverNumber} ({paymentDetails?.receiverUserName} on zfintech)
              </Text>
            </View>

            <Text
              style={{
                fontSize: 14,
                textAlign: 'center',
                paddingTop: 20,
                paddingBottom: 20,
              }}
            >
              Enter your PIN to confirm.
            </Text>

            <AppCodeField {...{ value, setValue, incorrectPin }} />

            <Button
              onPress={handlePress}
              disabled={value.length < 4}
              loading={isLoading}
              mode="contained"
              style={{ marginVertical: 50, backgroundColor: colors.primary }}
            >
              Send
            </Button>
          </View>
        </AppBottomSheet>
      </KeyboardAwareScrollView>
    );
  }
);

export default TransferPinBottomSheet;
