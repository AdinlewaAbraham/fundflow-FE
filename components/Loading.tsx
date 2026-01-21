import { StyleSheet, View } from 'react-native';
import React from 'react';
import { ActivityIndicator } from 'react-native-paper';

type Props = {
  size?: number;
};
const Loading: React.FC<Props> = ({ size }) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size={size ?? 40} />
    </View>
  );
};

export default Loading;

const styles = StyleSheet.create({});
