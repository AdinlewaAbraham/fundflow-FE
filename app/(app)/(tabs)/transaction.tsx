import TransactionList from '@/components/ui/transaction/TransactionList';
import useTheme from '@/hooks/useTheme';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Heading from '@/components/Heading';
import TransactionSummary from '@/components/ui/transaction/TransactionSummary';
import Spacing from '@/constants/Spacing';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Transaction() {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            paddingHorizontal: Spacing.md,
            justifyContent: 'space-between',
            alignItems: 'center',
            marginVertical: Spacing.md,
          }}
        >
          <Heading>Recent Transactions</Heading>
        </View>

        <TransactionList />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
