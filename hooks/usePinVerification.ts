import { useCallback, useState } from 'react';
import { PinScreenParams } from '@/interface';
import { router, useLocalSearchParams } from 'expo-router';
import { verifyUserTransactionPin } from '@/services/user';
import { ApolloError } from '@apollo/client';
import { Alert } from 'react-native';

export default function usePinVerification() {
  const [incorrectPin, setIncorrectPin] = useState(false);
  const [isVerifyingPin, setIsVerifyingPin] = useState(false);
  const [errMessage, setErrMessage] = useState<null | string>(null);

  const navigateToCreatePin = () => {
    const screenParams: PinScreenParams = { mode: 'create' };
    router.push({ pathname: '/(app)/enter-old-pin', params: screenParams });
  };

  const handleVerifyPinError = (error: ApolloError) => {
    if (error.graphQLErrors && error.graphQLErrors.length > 0) {
      const gqlError = error.graphQLErrors[0];
      const extensions = gqlError.extensions;

      if (extensions && extensions.code) {
        switch (extensions.code) {
          case 'UNAUTHENTICATED':
            setErrMessage(gqlError.message);
            setIncorrectPin(true);
            break;
          case 'NOT_FOUND':
            navigateToCreatePin();
            break;
          default:
            console.error('Unhandled GraphQL error:', gqlError.message);
            break;
        }
      }
    } else if (error.networkError) {
      console.error('Network error:', error.networkError);
    } else {
      console.error('Unexpected error:', error);
    }
  };

  const verifyPin = useCallback(async (pin: string) => {
    try {
      setIsVerifyingPin(true);
      setIncorrectPin(false);

      await verifyUserTransactionPin(pin);

      return true;
    } catch (error) {
      console.error(error);
      if (error instanceof ApolloError) {
        handleVerifyPinError(error);
      } else {
        console.error('Unexpected error:', error);
      }
      return false;
    } finally {
      setIsVerifyingPin(false);
    }
  }, []);

  const resetUsePinVerificationState = () => {
    setErrMessage(null);
    setIncorrectPin(false);
    setIsVerifyingPin(false);
  };

  return { verifyPin, incorrectPin, isVerifyingPin, errMessage, resetUsePinVerificationState };
}
