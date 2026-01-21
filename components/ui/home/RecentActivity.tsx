import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Text } from '@/components/Text';
import useTheme from '@/hooks/useTheme';
import { router } from 'expo-router';
import TransactionList from '../transaction/TransactionList';
import Spacing from '@/constants/Spacing';

const transactionsRenderLimitCount = 5;

const ViewAllHeader = () => {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
        paddingHorizontal: Spacing.lg,
      }}
    >
      <Text style={{ paddingVertical: 30, fontWeight: '700' }}>Recent activity</Text>

      <TouchableOpacity onPress={() => router.push('/(app)/(tabs)/transaction')}>
        <Text style={{ fontWeight: '600', color: colors.primary }} variant="h5">
          See all
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const RecentActivity = () => {
  return (
    <View style={{ flex: 1 }}>
      <ViewAllHeader />

      <TransactionList transactionsType="all" renderLimitCount={transactionsRenderLimitCount} />
    </View>
  );
};

export default RecentActivity;
