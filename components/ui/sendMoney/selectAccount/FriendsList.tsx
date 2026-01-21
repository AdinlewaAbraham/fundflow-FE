import withErrorAndLoading from '@/hoc/withErrorAndLoading';
import { Friend, PaymentDetails } from '@/interface';
import React, { useContext } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import { Text } from '@/components/Text';
import Avatar from '@/components/Avatar';
import useTheme from '@/hooks/useTheme';
import { router } from 'expo-router';
import { useTransactionStore } from '@/store/transaction.store';
import CustomTouchableFeedback from '@/components/CustomTouchableFeedback';

const EmptyFriends = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
      }}
    >
      <Text>You have no friends</Text>
    </View>
  );
};

type FriendCardProps = {
  friend: Friend;
};

const FriendCard: React.FC<FriendCardProps> = ({ friend }) => {
  const { colors } = useTheme();
  const { setPaymentDetails } = useTransactionStore();

  const hanldeAccountSelect = () => {
    const newPaymentDetails: PaymentDetails = {
      amount: 0,
      receiverNumber: friend.phoneNumber,
      receiverUserName: friend.username,
      receiverId: friend._id,
      narration: '',
    };
    setPaymentDetails(newPaymentDetails);
    router.push('/(app)/(send-money)/enter-amount-to-send');
  };

  return (
    <CustomTouchableFeedback onPress={hanldeAccountSelect}>
      <View
        style={{
          flexDirection: 'row',
          marginVertical: 10,
          alignItems: 'center',
          gap: 15,
          paddingHorizontal: 20
        }}
      >
        <Avatar size={48} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '600', fontSize: 14, flex: 1 }} numberOfLines={1}>
            {friend.username}
          </Text>
          <Text
            style={{
              fontSize: 13,
              flex: 1,
              color: colors.muted,
            }}
            numberOfLines={1}
          >
            {friend.phoneNumber}
          </Text>
        </View>
      </View>
    </CustomTouchableFeedback>
  );
};

type Props = {
  friends: Friend[];
};

export const renderFriendCard = ({ item }: { item: Friend }) => <FriendCard friend={item} />;

const FriendsList: React.FC<Props> = ({ friends }) => {
  if (friends === null || friends.length === 0) {
    return <EmptyFriends />;
  }

  return (
    <FlatList
      data={friends}
      renderItem={renderFriendCard}
      keyExtractor={(item) => item._id + item._id}
      style={{ flex: 1 }}
    />
  );
};

export default withErrorAndLoading(FriendsList);
