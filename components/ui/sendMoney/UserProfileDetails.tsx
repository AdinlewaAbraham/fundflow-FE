import { StyleSheet, Text, View } from 'react-native';
import React, { useContext } from 'react';
import Avatar from '@/components/Avatar';
import useTheme from '@/hooks/useTheme';

type Props = {
  userName?: string;
  phoneNumber?: string;
  additionalStyles?: View['props']['style'];
};
const UserProfileDetails: React.FC<Props> = ({ userName = '', phoneNumber = '', additionalStyles }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.center,
        {
          gap: 8,
          marginBottom: 10,
        },
        additionalStyles,
      ]}
    >
      <Avatar size={100} />

      <View style={[styles.center]}>
        <Text
          style={{
            fontWeight: '600',
            fontSize: 14,
            lineHeight: 17,
          }}
        >
          {userName}
        </Text>
        <Text
          style={{
            fontSize: 12,
            lineHeight: 15,
            color: colors.muted,
          }}
        >
          {phoneNumber}
        </Text>
      </View>
    </View>
  );
};

export default UserProfileDetails;

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
