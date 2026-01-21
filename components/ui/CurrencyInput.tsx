import useTheme from '@/hooks/useTheme';
import React, { useRef } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';

interface CustomInputProps extends TextInputProps {
  handleAmountChange?: (c: string) => void;
  value: string;
}
const CurrencyInput: React.FC<CustomInputProps> = ({ handleAmountChange, value }) => {
  const inputRef = useRef<TextInput>(null);

  const { colors } = useTheme();

  const onChangeText = (text: string) => {
    const regex = /^\d*\.?\d{0,2}$/;
    if (handleAmountChange && regex.test(text)) {
      handleAmountChange(text);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.currencySign, value ? styles.currencySignWithAmount : null, { color: colors.onBackground }]}>
        {'\u20A6'}
      </Text>
      <TextInput
        style={[styles.input, { color: colors.onBackground }, { width: value ? 'auto' : 100 }]}
        placeholder="0"
        placeholderTextColor={colors.onBackground}
        ref={inputRef}
        keyboardType="numeric"
        underlineColorAndroid="transparent"
        onChangeText={onChangeText}
        testID="dollar-input"
        selectionColor={colors.primary}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currencySign: {
    fontSize: 24,
    marginRight: -32,
    position: 'relative',
    top: -8,
  },
  currencySignWithAmount: {
    marginRight: 0,
  },
  input: {
    fontSize: 48,
    color: 'red',
    textAlign: 'center',
    borderWidth: 0,
    borderColor: 'transparent',
  },
});

export default CurrencyInput;
