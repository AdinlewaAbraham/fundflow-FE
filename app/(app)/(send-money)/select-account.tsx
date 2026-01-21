import { StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SearchUsersResult from '@/components/ui/sendMoney/selectAccount/SearchUsersResult';
import useTheme from '@/hooks/useTheme';
import Searchbar from '@/components/Searchbar';
import FriendsList from '@/components/ui/sendMoney/selectAccount/FriendsList';
import { useFriendsList } from '@/hooks/useFriendsList';
import Spacing from '@/constants/Spacing';
import { useSearchUsers } from '@/hooks/useSearchUsers';
import debounce from 'lodash/debounce';

const SearchBar: React.FC<React.ComponentProps<typeof Searchbar>> = (props) => {
  const { colors } = useTheme();

  return (
    <View style={{ padding: Spacing.lg }}>
      <Searchbar placeholder="Search friend" {...props} style={{ height: 50 }} />
      <Text
        style={{
          fontWeight: '600',
          fontSize: 14,
          paddingTop: 10,
          color: colors.muted,
        }}
      >
        Send money quickly to your friends on ZFINTECH
      </Text>
    </View>
  );
};
const SelectAccount = () => {
  const [searchText, setSearchText] = useState('');

  const { beneficiaries, loading, error } = useFriendsList();
  const { users, error: searchUsersError, loading: isSearchingForUsers, searchUsers } = useSearchUsers();

  const debouncedSearch = useCallback(
    debounce((text: string) => {
      if (text) searchUsers(text);
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(searchText);

    return () => {
      debouncedSearch.cancel();
    };
  }, [searchText, debouncedSearch]);

  return (
    <View style={{ flex: 1 }}>
      <SearchBar value={searchText} onChangeText={setSearchText} />
      {searchText ? (
        <SearchUsersResult users={users} loading={isSearchingForUsers} error={searchUsersError} />
      ) : (
        <FriendsList error={error} isLoading={loading} friends={beneficiaries} />
      )}
    </View>
  );
};

export default SelectAccount;

const styles = StyleSheet.create({});
