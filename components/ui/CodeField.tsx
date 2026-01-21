import { StyleSheet, Text } from 'react-native';
import React from 'react';
import { useBlurOnFulfill, useClearByFocusCell, Cursor, CodeField } from 'react-native-confirmation-code-field';
import useTheme from '@/hooks/useTheme';

const CELL_COUNT = 4;
const box_styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  title: { textAlign: 'center', fontSize: 30 },
  codeFieldRoot: { marginTop: 40, width: '70%', alignSelf: 'center' },
  cell: {
    width: 46,
    height: 52,
    lineHeight: 38,
    fontSize: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8D8D8D',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 5,
    color: '#f5cf01',
  },
  focusCell: {
    borderColor: '#f5cf01',
  },
});

type Props = { incorrectPin?: boolean; value: string; setValue: (c: string) => void } & Omit<
  React.ComponentProps<typeof CodeField>,
  'renderCell'
>;
const AppCodeField: React.FC<Props> = ({ incorrectPin = false, value, setValue, ...appCodeFieldProps }) => {
  const { colors } = useTheme();
  const codeFieldref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  return (
    <CodeField
      ref={codeFieldref}
      {...props}
      {...appCodeFieldProps}
      value={value}
      onChangeText={(text) => setValue(text)}
      cellCount={CELL_COUNT}
      rootStyle={box_styles.codeFieldRoot}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      renderCell={({ index, symbol, isFocused }) => (
        <Text
          key={index}
          style={[
            box_styles.cell,
            isFocused && box_styles.focusCell,
            incorrectPin && { borderColor: colors.error, color: colors.error },
          ]}
          onLayout={getCellOnLayoutHandler(index)}
          testID={`transfer-request-pin-cell-${index}`}
        >
          {symbol || (isFocused ? <Cursor /> : null)}
        </Text>
      )}
    />
  );
};

export default AppCodeField;

const styles = StyleSheet.create({});
