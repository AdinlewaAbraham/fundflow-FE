import React from 'react';
import TransactionListWithErrorAndLoading from './TransactionListWithErrorAndLoading';
import { TransactionsType } from '@/interface';
import { useUserTransactions } from '@/hooks/useTransactions';

type Props = {
  renderLimitCount?: number;
};
const TransactionList: React.FC<Props> = ({ renderLimitCount }) => {
  const { loading, error, transactions, hasNextPage, loadMore } = useUserTransactions();

  return (
    <TransactionListWithErrorAndLoading
      isLoading={Array.isArray(transactions) && transactions.length > 0 ? false : loading}
      error={error}
      renderLimitCount={renderLimitCount}
      transactions={transactions}
      loadMoreTransactions={loadMore}
      hasNextPage={hasNextPage}
    />
  );
};

export default TransactionList;
