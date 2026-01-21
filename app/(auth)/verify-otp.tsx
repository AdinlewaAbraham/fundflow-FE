import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Spacer from '@/components/Spacer';
import ShortPinForm from '@/components/ui/ShortPinForm';
import Spacing from '@/constants/Spacing';
import { useLocalSearchParams } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import Spinner from '@/components/Spinner';

const VerifyOTP = () => {
  const { verifyPhoneAndDevice, isLoading, error } = useAuth();
  const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();

  const handleOTPComplete = async (otp: string) => {
    await verifyPhoneAndDevice({
      deviceInfo: {
        deviceId: 'not implementiong',
        deviceName: 'not implementiong',
        deviceType: 'not implementiong',
        ipAddress: 'not implementiong',
      },
      otp,
      phoneNumber,
    });
  };

  return (
    <>
      <Spinner visible={isLoading} />
      <View style={styles.container}>
        <Spacer size={'xl'} />
        <ShortPinForm header={'Enter otp'} onComplete={handleOTPComplete} error={error} />
      </View>
    </>
  );
};

export default VerifyOTP;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
});
