import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Avatar from '@/components/Avatar';
import Spacing from '@/constants/Spacing';
import { useUserProfile } from '@/hooks/useUserProfile';

const GreetingsHeader = () => {
  const { userProfile, loading } = useUserProfile();

  const firstName = userProfile?.fullname.split(' ')[0];

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingHorizontal: Spacing.lg }}>
      <Avatar size={50} />
      <Text style={{ textTransform: 'capitalize' }}>Hi, {firstName}</Text>
    </View>
  );
};

export default GreetingsHeader;

const styles = StyleSheet.create({});
