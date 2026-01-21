import { Friend } from '@/interface';
import { useQuery, gql } from '@apollo/client';
import { useState, useCallback, useEffect } from 'react';

const GET_USER_BENEFICIARIES = gql`
  query GetUserBeneficiaries($pagination: PaginationInput!, $search: String) {
    getUserBeneficiaries(pagination: $pagination, search: $search) {
      items {
        _id
        username
        phoneNumber
        fullname
      }
      total
      page
      limit
      hasNextPage
    }
  }
`;

interface BeneficiariesResponse {
  items: Friend[];
  total: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
}

export const useFriendsList = (initialLimit: number = 10) => {
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [search, setSearch] = useState('');
  const [localBeneficiaries, setLocalBeneficiaries] = useState<Friend[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [total, setTotal] = useState(0);

  const { loading, error, data, fetchMore, refetch } = useQuery<{ getUserBeneficiaries: BeneficiariesResponse }>(
    GET_USER_BENEFICIARIES,
    {
      variables: {
        pagination: { page, limit },
        search,
      },
      notifyOnNetworkStatusChange: true,
    }
  );

  useEffect(() => {
    if (data?.getUserBeneficiaries) {
      if (page === 1) {
        setLocalBeneficiaries(data.getUserBeneficiaries.items);
      } else {
        setLocalBeneficiaries(prev => [...prev, ...data.getUserBeneficiaries.items]);
      }
      setHasNextPage(data.getUserBeneficiaries.hasNextPage);
      setTotal(data.getUserBeneficiaries.total);
    }
  }, [data, page]);

  const loadMore = useCallback(() => {
    if (hasNextPage) {
      fetchMore({
        variables: {
          pagination: { page: page + 1, limit },
          search,
        },
      }).then(() => setPage(prev => prev + 1));
    }
  }, [fetchMore, hasNextPage, page, limit, search]);

  const searchBeneficiaries = useCallback((searchTerm: string) => {
    setSearch(searchTerm);
    setPage(1);
    setLocalBeneficiaries([]);
    refetch({
      pagination: { page: 1, limit },
      search: searchTerm,
    });
  }, [refetch, limit]);

  return {
    beneficiaries: localBeneficiaries,
    loading,
    error,
    loadMore,
    hasNextPage,
    searchBeneficiaries,
    total,
  };
};