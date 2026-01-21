import { View } from 'react-native';
import React from 'react';
import { Text } from '@/components/Text';

const EmptyTransactions = () => {
  return (
    <View
      style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text variant='h3'>no transactions </Text>
    </View>
  );
};

export default EmptyTransactions;
