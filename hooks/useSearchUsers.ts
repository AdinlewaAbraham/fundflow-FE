import { Friend } from '@/interface';
import { gql, useLazyQuery } from '@apollo/client';
import { useState, useEffect, useCallback } from 'react';
import debounce from 'lodash/debounce';

const GET_USER_BENEFICIARIES = gql`
  query GetUsers($pagination: PaginationInput!, $search: String) {
    getUsers(pagination: $pagination, search: $search) {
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

interface UsersResponse {
  items: Friend[];
  total: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
}

export function useSearchUsers(initialLimit: number = 10) {
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [search, setSearch] = useState('');
  const [localUsers, setLocalUsers] = useState<Friend[]>([]);
  const [localTotal, setLocalTotal] = useState(0);
  const [localHasNextPage, setLocalHasNextPage] = useState(false);

  const [getUsers, { loading, error, data, fetchMore }] = useLazyQuery<{ getUsers: UsersResponse }>(
    GET_USER_BENEFICIARIES,
    {
      notifyOnNetworkStatusChange: true,
    }
  );

  useEffect(() => {
    getUsers({
      variables: {
        pagination: { page, limit },
        search,
      },
    });
  }, []);

  useEffect(() => {
    if (data?.getUsers) {
      setLocalUsers((prevUsers) => {
        if (page === 1) {
          return data.getUsers.items;
        } else {
          return [...prevUsers, ...data.getUsers.items];
        }
      });
      setLocalTotal(data.getUsers.total);
      setLocalHasNextPage(data.getUsers.hasNextPage);
    }
  }, [data, page]);

  const loadMore = useCallback(() => {
    if (localHasNextPage) {
      fetchMore({
        variables: {
          pagination: { page: page + 1, limit },
          search,
        },
      }).then(() => setPage((prev) => prev + 1));
    }
  }, [fetchMore, page, limit, search, localHasNextPage]);

  const debouncedSearch = useCallback(
    debounce((searchTerm: string) => {
      setPage(1);
      getUsers({
        variables: {
          pagination: { page: 1, limit },
          search: searchTerm,
        },
      });
    }, 300),
    [getUsers, limit]
  );

  const searchUsers = (searchTerm: string) => {
    setSearch(searchTerm);
    debouncedSearch(searchTerm);
  };

  return {
    users: localUsers,
    loading,
    error,
    loadMore,
    hasNextPage: localHasNextPage,
    searchUsers,
    total: localTotal,
  };
}
