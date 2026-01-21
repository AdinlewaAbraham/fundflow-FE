import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import SuccessView from '@/components/ui/SuccessView ';

const FundWalletSuccess = () => {
  return (
    <SuccessView
      headerText="Account Funded Successfully"
      descriptionText="Your account has been credited with the deposited amount. The funds are now available for use."
    />
  );
};

export default FundWalletSuccess;

const styles = StyleSheet.create({});
