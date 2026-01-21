import React, { forwardRef, memo, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';
import useTheme from '@/hooks/useTheme';

type Props = React.ComponentProps<typeof PaperButton>;

const Button = forwardRef<TouchableOpacity, Props>(({ mode, style, children, onPress, ...props }, ref) => {
  const { colors } = useTheme();
  const [isPressed, setIsPressed] = useState(false);
  const handlePressIn = () => {
    setIsPressed(true);
  };
  const handlePressOut = () => {
    setIsPressed(false);
  };
  return (
    <TouchableOpacity
      ref={ref}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.5}
      disabled={props.disabled}
    >
      <PaperButton
        style={[
          styles.button,
          mode === 'outlined' && {
            borderWidth: 1.2,
            backgroundColor: colors.surface,
          },
          style,
          props.disabled === true && {
            backgroundColor: colors.surfaceDisabled,
          },
        ]}
        labelStyle={[styles.text, props.disabled === true && { color: colors.onSurfaceDisabled }]}
        contentStyle={[
          styles.buttonContent,
          mode === 'outlined' && isPressed && { backgroundColor: colors.primaryContainer },
        ]}
        mode={mode}
        {...props}
      >
        {children}
      </PaperButton>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  button: {
    width: '100%',
    borderRadius: 30,
  },
  buttonContent: {
    padding: 4,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 15,
    lineHeight: 26,
  },
});

export default memo(Button);
