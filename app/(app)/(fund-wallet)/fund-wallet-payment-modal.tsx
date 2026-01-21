import { StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import PayWithFlutterwave, { RedirectParams } from 'flutterwave-react-native/dist/PayWithFlutterwave';

const FundWalletPaymentModal = () => {
  const { tx_ref, integrity_hash, amount, currency, email } = useLocalSearchParams<{
    tx_ref: string;
    integrity_hash: string;
    amount: string;
    currency: string;
    email: string;
  }>();

  const handleOnRedirect = (data: RedirectParams) => {
    if (data.status === 'successful') {
      router.push('/(app)/(fund-wallet)/fund-wallet-success');
    } else {
      router.push('/(app)/(tabs)/');
    }
  };

  useEffect(() => {
    if (!(tx_ref && integrity_hash && amount && currency && email)) {
      if (router.canGoBack()) router.back();
    }
  }, [tx_ref, integrity_hash, amount, currency, email]);

  return (
    <PayWithFlutterwave
      onRedirect={handleOnRedirect}
      options={{
        tx_ref,
        authorization: 'FLWPUBK_TEST-8a5923695fe52df678bc994baf3f0d37-X',
        customer: {
          email,
        },
        amount: parseFloat(amount),
        currency: 'NGN',
        // integrity_hash,
      }}
      style={{ flex: 1 }}
    />
  );
};

export default FundWalletPaymentModal;

const styles = StyleSheet.create({});
