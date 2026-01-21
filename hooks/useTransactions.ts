import { Transaction } from '@/interface';
import { gql, useQuery } from '@apollo/client';
import { useState, useCallback, useEffect } from 'react';

const GET_USER_TRANSACTIONS = gql`
  query GetUserTransactions($pagination: PaginationInput!, $filters: TransactionsFilters) {
    getUserTransactions(pagination: $pagination, filters: $filters) {
      items {
        _id
        amount
        charge
        type
        status
        timestamp
        transactionHash
        sender {
          _id
          username
          phoneNumber
        }
        recipient {
          _id
          username
          phoneNumber
        }
      }
      total
      page
      limit
      hasNextPage
    }
  }
`;

export interface TransactionFilters {
  type?: string;
  status?: string;
  startDate?: Date;
  endDate?: Date;
}

export const useUserTransactions = (initialFilters: TransactionFilters = {}) => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<TransactionFilters>(initialFilters);
  const [localTransactions, setLocalTransactions] = useState<Transaction[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [total, setTotal] = useState(0);

  const { loading, error, data, fetchMore, refetch } = useQuery(GET_USER_TRANSACTIONS, {
    variables: {
      pagination: { page, limit: 20 },
      filters,
    },
    fetchPolicy: 'cache-and-network',
    nextFetchPolicy: 'cache-first',
    notifyOnNetworkStatusChange: true,
  });

  useEffect(() => {
    if (data?.getUserTransactions) {
      if (page === 1) {
        setLocalTransactions(data.getUserTransactions.items);
      } else {
        setLocalTransactions(prev => [...prev, ...data.getUserTransactions.items]);
      }
      setHasNextPage(data.getUserTransactions.hasNextPage);
      setTotal(data.getUserTransactions.total);
    }
  }, [data, page]);

  const loadMore = useCallback(() => {
    if (hasNextPage) {
      fetchMore({
        variables: {
          pagination: { page: page + 1, limit: 20 },
          filters,
        },
      }).then(() => setPage(prev => prev + 1));
    }
  }, [fetchMore, hasNextPage, page, filters]);

  const updateFilters = useCallback(
    (newFilters: TransactionFilters) => {
      setFilters(newFilters);
      setPage(1);
      setLocalTransactions([]);
      refetch({
        pagination: { page: 1, limit: 20 },
        filters: newFilters,
      });
    },
    [refetch]
  );

  return {
    transactions: localTransactions,
    total,
    loading,
    error,
    loadMore,
    hasNextPage,
    updateFilters,
  };
};