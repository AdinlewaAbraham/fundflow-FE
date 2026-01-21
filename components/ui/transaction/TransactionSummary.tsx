import { TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useUserProfile } from '@/hooks/useUserProfile';
import { formatBalanceAmount } from '@/utils';
import { useTransactions } from '@/hooks/useTransactions';
import { Text } from '@/components/Text';
import { Feather } from '@expo/vector-icons';
import Spacing from '@/constants/Spacing';
import useTheme from '@/hooks/useTheme';
import { useTransactionStore } from '@/store/transaction.store';

export type TransactionsType = 'all' | 'income' | 'expenses';

type TransactionSummaryCardProps = {
  item: { id: number; name: string; amount: string; iconName: keyof typeof Feather.glyphMap };
  index: number;
  activeTab?: TransactionsType;
};
const TransactionSummaryCard: React.FC<TransactionSummaryCardProps> = ({ index, item, activeTab }) => {
  const { colors } = useTheme();
  const isActive = activeTab && activeTab.toLowerCase() === item.name.toLowerCase();

  return (
    <TouchableOpacity
      onPress={() => {}}
      disabled={isActive}
      style={{
        flex: 1,
        flexDirection: 'row',
        gap: Spacing.md,
        // borderColor: theme.inceomeTabBorder,
        borderWidth: 1,
        borderRadius: 8,
        alignItems: 'center',
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.m,
        // backgroundColor: isActive ? theme.activeBox : theme.modalBg,
      }}
      key={index}
    >
      <View
        style={{
          // backgroundColor: theme.common.quickLinkBg,
          padding: 10,
          borderRadius: 8,
        }}
      >
        <Feather size={Spacing.lg} name={item.iconName} color={colors.primary} />
      </View>

      <View style={{ flex: 1 }}>
        <Text
          style={{
            ...(isActive ? {} : { color: colors.muted }),
          }}
          variant="h6"
          numberOfLines={1}
        >
          {item.name}
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            paddingTop: 3,
            flex: 1,
            ...(isActive ? {} : { color: colors.muted }),
          }}
          numberOfLines={1}
        >
          {item.amount}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

type Props = {
  activeTab?: TransactionsType;
};
const TransactionSummary: React.FC<Props> = ({ activeTab }) => {
  const { userProfile } = useUserProfile();
  const { transactions } = useTransactionStore();

  const totalSent = transactions.reduce((total, { recipient, amount }) => {
    const isSender = recipient !== userProfile?._id;
    return total + (isSender ? parseFloat(amount) : 0);
  }, 0);

  const totalReceived = transactions.reduce((total, { recipient, amount }) => {
    const isSender = recipient !== userProfile?._id;
    return total + (isSender ? 0 : parseFloat(amount));
  }, 0);

  const spent: TransactionSummaryCardProps['item'][] = [
    {
      id: 1,
      name: 'Income',
      amount: formatBalanceAmount(totalReceived),
      iconName: 'trending-up',
    },
    {
      id: 2,
      name: 'Expenses',
      amount: formatBalanceAmount(totalSent),
      iconName: 'trending-down',
    },
  ];
  return (
    <View
      style={{
        flexDirection: 'row',
        marginTop: 20,
        gap: 20,
        marginHorizontal: 20,
      }}
    >
      {spent.map((item, index) => (
        <TransactionSummaryCard index={index} item={item} key={item.id} activeTab={activeTab} />
      ))}
    </View>
  );
};

export default TransactionSummary;
