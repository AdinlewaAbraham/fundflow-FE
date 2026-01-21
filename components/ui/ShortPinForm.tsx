import { Keyboard, StyleSheet, View } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import Button from '@/components/Button';
import Heading from '../Heading';
import Spacer from '../Spacer';
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from 'react-native-confirmation-code-field';
import { Text } from '@/components/Text';
import useTheme from '@/hooks/useTheme';

type Props = {
  header: string;
  buttonText?: string;
  onComplete: (otp: string) => void;
  cellCount?: number;
  error?: any;
};

const box_styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  title: { textAlign: 'center', fontSize: 30 },
  codeFieldRoot: { marginTop: 40, width: '90%', alignSelf: 'center' },
  cell: {
    width: 46,
    height: 52,
    lineHeight: 48,
    fontSize: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8D8D8D',
    display: 'flex',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 5,
    color: '#1384EE',
  },
  focusCell: {
    borderColor: '#1778FB',
  },
  incorrectPin: {
    borderColor: 'red',
    color: 'red',
  },
});

const ShortPinForm: React.FC<Props> = ({ header, buttonText, onComplete, cellCount = 4, error }) => {
  const { colors } = useTheme();
  const [otp, setOtp] = useState('');

  const [buttonEnabled, setButtonEnabled] = useState(false);

  const handleComplete = useCallback((otp: string) => {
    Keyboard.dismiss();
    setOtp(otp);
    onComplete(otp);
  }, []);

  const onValueChange = (value: string) => {
    if (value.length === cellCount) {
      setButtonEnabled(true);
    } else {
      setButtonEnabled(false);
    }
  };

  const ref = useBlurOnFulfill({ value: otp, cellCount: cellCount });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  return (
    <View>
      <Heading>{header}</Heading>

      <Spacer size="xxs" />
      {error && (
        <Text variant="h5" style={{ color: colors.error }}>
          {error.message}
        </Text>
      )}
      <Spacer size={'xl'} />

      <CodeField
        ref={ref}
        {...props}
        value={otp}
        onChangeText={onValueChange}
        cellCount={cellCount}
        rootStyle={[box_styles.codeFieldRoot]}
        keyboardType="decimal-pad"
        textContentType="oneTimeCode"
        placeholder="123"
        renderCell={({ index, symbol, isFocused }) => (
          <Text
            key={index}
            style={[box_styles.cell, isFocused && box_styles.focusCell]}
            onLayout={getCellOnLayoutHandler(index)}
            testID={`otp-cell-${index}`}
          >
            {symbol || (isFocused ? <Cursor /> : null)}
          </Text>
        )}
      />

      <Spacer size={'xl'} />

      <Button mode="contained" onPress={() => handleComplete(otp || '')} disabled={!buttonEnabled}>
        {buttonText || 'Continue'}
      </Button>
    </View>
  );
};

export default ShortPinForm;

const styles = StyleSheet.create({});
