import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import SuccessView from '@/components/ui/SuccessView ';

const WithdrawalInitialization = () => {
  return (
    <SuccessView
      headerText="Withdrawal Initiated"
      descriptionText="Your withdrawal request has been received and is being processed. You will be notified once the transfer is complete."
    />
  );
};

export default WithdrawalInitialization;

const styles = StyleSheet.create({});
