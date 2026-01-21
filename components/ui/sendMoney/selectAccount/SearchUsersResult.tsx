import { Friend } from '@/interface';
import React from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { renderFriendCard } from './FriendsList';
import { Text } from '@/components/Text';

type Props = {
  users: Array<Friend> | null;
  loading: boolean;
  error: any;
};
const SearchUsersResult: React.FC<Props> = ({ users, loading, error }) => {
  if (users !== null && users.length === 0 && !loading) {
    return <Text style={{ color: 'red', textAlign: 'center' }}>no users found</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      {loading && <ActivityIndicator size={'small'} style={{ paddingVertical: 10 }} />}

      {error && <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>}
      <FlatList
        data={users}
        renderItem={renderFriendCard}
        keyExtractor={(item, index) => 'search' + item._id + index}
        style={{ flex: 1 }}
      />
    </View>
  );
};

export default SearchUsersResult;
