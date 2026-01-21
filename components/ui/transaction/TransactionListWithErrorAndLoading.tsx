import { View, FlatList } from 'react-native';
import React, { useMemo } from 'react';
import withErrorAndLoading from '../../../hoc/withErrorAndLoading';
import { Transaction } from '../../../interface';
import TransactionCard from './TransactionCard';
import { Text } from '@/components/Text';
import EmptyTransactions from './EmptyTransactions';
import Spacing from '@/constants/Spacing';
import Loading from '@/components/Loading';

function formatTransactionGroupDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
}

type Props = {
  renderLimitCount: number | undefined;
  transactions: Array<Transaction>;
  loadMoreTransactions: () => void;
  hasNextPage: boolean;
  isLoading: boolean;
};
const TransactionListWithErrorAndLoading: React.FC<Props> = ({
  renderLimitCount,
  transactions,
  loadMoreTransactions,
  hasNextPage,
  isLoading,
}) => {
  const groupedTransactions = useMemo(() => {
    if (typeof renderLimitCount !== 'number') return [];

    const groupedTransactionsMap: Map<string, Transaction[]> = new Map();

    transactions.slice(0, renderLimitCount).forEach((transaction) => {
      const transactionDate = formatTransactionGroupDate(new Date(parseInt(transaction.timestamp)));
      if (!groupedTransactionsMap.has(transactionDate)) {
        groupedTransactionsMap.set(transactionDate, []);
      }
      groupedTransactionsMap.get(transactionDate)?.push(transaction);
    });

    return Array.from(groupedTransactionsMap, ([dateString, transactions]) => ({
      dateString,
      transactions,
    }));
  }, [transactions, renderLimitCount]);

  if (transactions.length === 0) return <EmptyTransactions />;

  if (typeof renderLimitCount === 'number') {
    return (
      <View
        style={{
          display: 'flex',
          gap: 25,
        }}
      >
        {groupedTransactions.map(({ dateString, transactions }) => (
          <View
            style={{
              display: 'flex',
              gap: 20,
            }}
            key={dateString}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                paddingHorizontal: Spacing.lg,
              }}
            >
              {dateString}
            </Text>
            <View>
              {transactions.map((transaction) => (
                <TransactionCard key={transaction._id} transaction={transaction} />
              ))}
            </View>
          </View>
        ))}
      </View>
    );
  }

  const renderTransactionCard = ({ item }: { item: Transaction }) => <TransactionCard transaction={item} />;
  return (
    <FlatList
      data={transactions}
      renderItem={renderTransactionCard}
      keyExtractor={(item) => item._id}
      onEndReached={loadMoreTransactions}
      onEndReachedThreshold={0.1}
      ListFooterComponent={
        transactions.length > 0 && Loading ? (
          <View style={{ paddingVertical: Spacing.xxxs }}>
            <Loading size={20} />
          </View>
        ) : null
      }
    />
  );
};

export default withErrorAndLoading(TransactionListWithErrorAndLoading);
