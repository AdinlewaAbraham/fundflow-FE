/* eslint-disable react-native/no-inline-styles */
import React, { useMemo } from 'react';
import { View, Pressable } from 'react-native';
import { Transaction } from '@/interface';
import { Text } from '@/components/Text';
import { formatBalanceAmount } from '@/utils';
import { Feather } from '@expo/vector-icons';
import Spacing from '@/constants/Spacing';
import useTheme from '@/hooks/useTheme';
import { router } from 'expo-router';
import { useUserProfile } from '@/hooks/useUserProfile';
import CustomTouchableFeedback from '@/components/CustomTouchableFeedback';

type Props = {
  transaction: Transaction;
};
const TransactionCard: React.FC<Props> = ({ transaction }) => {
  const { colors } = useTheme();
  const { userProfile } = useUserProfile();

  const isSender: boolean = useMemo(() => {
    if (transaction.type === 'DEPOSIT') {
      return false;
    } else if (transaction.type === 'WITHDRAWAL') {
      return true;
    }

    return transaction.sender._id === userProfile?._id;
  }, [transaction, userProfile?._id]);

  const transactionDate = new Date(parseInt(transaction.timestamp));
  const formattedDateTime = `${transactionDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })}, ${transactionDate.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })}`;

  const toReceipt = () => {
    router.push({ pathname: `/(app)/receipt/[id]`, params: { id: transaction._id } });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return colors.green;
      case 'pending':
        return 'blue';
      case 'failed':
        return colors.error;
      default:
        return colors.onBackground;
    }
  };

  return (
    <CustomTouchableFeedback onPress={toReceipt}>
      <View
        style={{
          flexDirection: 'row',
          marginVertical: 10,
          justifyContent: 'space-between',
          paddingHorizontal: Spacing.lg,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Feather
            name={isSender ? 'arrow-down-circle' : 'arrow-up-circle'}
            size={Spacing.lg}
            color={isSender ? colors.error : colors.green}
          />
          <View>
            <Text variant="h5">{transaction.type.charAt(0).toUpperCase() + transaction.type.substring(1)}</Text>
            <Text
              variant="h5"
              style={{
                paddingTop: 3,
              }}
            >
              {formattedDateTime}
            </Text>
          </View>
        </View>

        <View style={{ justifyContent: 'flex-end' }}>
          <Text
            variant="h5"
            style={{
              fontWeight: '700',
              color: isSender ? colors.error : colors.green,
            }}
          >
            {formatBalanceAmount((isSender ? -1 : 1) * transaction.amount)}
          </Text>

          <Text
            variant="h6"
            style={{
              color: getStatusColor(transaction.status),
              paddingTop: 3,
            }}
          >
            {transaction.status.toUpperCase()}
          </Text>
        </View>
      </View>
    </CustomTouchableFeedback>
  );
};

export default TransactionCard;
