import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import Receipt from '@/components/ui/transaction/receipt/Receipt';
import { useTransactionDetails } from '@/hooks/useTransactionDetails';

const ReceiptScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { transactionDetails, loading, error } = useTransactionDetails(id);

  return <Receipt error={error} isLoading={loading} transactionDetails={transactionDetails} />;
};

export default ReceiptScreen;

const styles = StyleSheet.create({});
