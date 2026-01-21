import React, { useState, forwardRef, memo } from 'react';
import {
  StyleSheet,
  TextInput as RNTextInput,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  TextInputSubmitEditingEventData,
  TextInputEndEditingEventData,
} from 'react-native';
import { TextInput as PaperInput } from 'react-native-paper';
import useTheme from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';

type PaperInputProps = React.ComponentProps<typeof PaperInput>;
const TextInput = forwardRef<
  RNTextInput,
  PaperInputProps & {
    additionalOutlineStyle?: PaperInputProps['outlineStyle'];
    additionalContentStyle?: PaperInputProps['contentStyle'];
    password?: boolean;
  }
>(function ({ style, additionalOutlineStyle, additionalContentStyle, password = false, ...props }, ref) {
  const { colors } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(password);
  const [focused, setFocused] = useState(false);
  const onFocus = () => setFocused(true);
  const onBlur = (
    e: NativeSyntheticEvent<TextInputFocusEventData | TextInputSubmitEditingEventData | TextInputEndEditingEventData>
  ) => {
    props?.onBlur?.(e);
    setFocused(false);
  };
  return (
    <PaperInput
      ref={ref}
      style={{ backgroundColor: colors.surface }}
      outlineStyle={[
        styles.outline,
        { borderColor: focused ? colors.primary : colors.outlineVariant },
        additionalOutlineStyle,
      ]}
      contentStyle={[styles.content, additionalContentStyle]}
      selectionColor={colors.primary}
      underlineColor="transparent"
      placeholderTextColor={colors.muted}
      mode="outlined"
      autoCorrect={false}
      onFocus={onFocus}
      onBlur={onBlur}
      onSubmitEditing={onBlur}
      onEndEditing={onBlur}
      secureTextEntry={isPasswordVisible}
      right={
        password && (
          <PaperInput.Icon
            icon={() => <Ionicons name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'} size={20} />}
            color={colors.muted}
            rippleColor="transparent"
            size={18}
            style={{ opacity: 0.8 }}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          />
        )
      }
      {...props}
    />
  );
});

export const TextInputIcon = PaperInput.Icon;

const styles = StyleSheet.create({
  outline: {
    borderWidth: 1,
    borderRadius: 1000,
  },
  content: {
    fontSize: 14,
  },
});

export default memo(TextInput);
