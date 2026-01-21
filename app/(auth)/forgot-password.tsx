import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';

export default function ForgotPassword() {
  return (
    <SafeAreaView>
      <KeyboardAwareScrollView></KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
