import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const GenericErrorComponent: React.FC<{ message?: string }> = ({ message }) => {
  return (
    <View style={styles.container}>
      <Text>{message}</Text>
    </View>
  );
};

export default GenericErrorComponent;

const styles = StyleSheet.create({ container: { flex: 1, alignItems: 'center', justifyContent: 'center' } });
