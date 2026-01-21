import { Platform, StyleSheet, Text, View } from 'react-native';
import React, { ReactNode } from 'react';
import {
  KeyboardAwareScrollView as MainKeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from 'react-native-keyboard-aware-scroll-view';

interface Props extends KeyboardAwareScrollViewProps {}
const KeyboardAwareScrollView: React.FC<Props> = ({ ...rest }) => {
  return (
    <MainKeyboardAwareScrollView
      {...rest}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
      enableOnAndroid
      extraScrollHeight={Platform.select({ ios: 0, android: 50 })}
      contentContainerStyle={{ flexGrow: 1 }}
    />
  );
};

export default KeyboardAwareScrollView;

const styles = StyleSheet.create({});
