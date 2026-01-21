import { SignInCredentials, SignUpCredentials, VerifyPhoneAndDeviceParams } from '@/interface';
import { login, signUp as fetchSignUp, verifyPhoneAndDevice as fetchVerifyPhoneAndDevice } from '@/services/auth';
import { setSession } from '@/store/session.store';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [requiresOTP, setRequiresOTP] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleAuthError = useCallback((err: any) => {
    if (err.reason === 'UNVERIFIED_PHONE' || err.reason === 'UNVERIFIED_DEVICE') {
      setRequiresOTP(true);
      setPhoneNumber(err.phoneNumber);
      router.push('/(auth)/verify-otp');
    } else {
      setError(err);
    }
  }, []);

  const signIn = useCallback(
    async (credentials: SignInCredentials, onSuccess?: () => void) => {
      setIsLoading(true);
      setError(null);
      try {
        const { errors: signInErrors, data: signInData } = await login(credentials);
        if (signInErrors) throw signInErrors[0];
        if (signInData) {
          setSession(signInData.login);
        }
        onSuccess?.();
      } catch (err) {
        console.error(JSON.stringify(err));
        handleAuthError(err);
      } finally {
        setIsLoading(false);
      }
    },
    [handleAuthError]
  );

  const signUp = useCallback(async (credentials: SignUpCredentials, onSuccess?: () => void) => {
    setIsLoading(true);
    setError(null);
    try {
      const { errors: signUpErrors } = await fetchSignUp(credentials);
      if (signUpErrors) throw signUpErrors[0];
      setRequiresOTP(true);
      setPhoneNumber(credentials.phoneNumber);
      // router.push('/verify-otp');
      router.push('/login');
    } catch (err) {
      console.error(JSON.stringify(err));
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyPhoneAndDevice = useCallback(async (credentials: VerifyPhoneAndDeviceParams) => {
    setIsLoading(true);
    setError(null);
    try {
      const { errors: verifyErrors, data: verifyData } = await fetchVerifyPhoneAndDevice(credentials);
      if (verifyErrors) throw verifyErrors[0];
      if (verifyData) {
        setSession(verifyData);
        setRequiresOTP(false);
        router.push('/(tabs)/');
      }
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    signIn,
    signUp,
    verifyPhoneAndDevice,
    requiresOTP,
    phoneNumber,
  };
}
