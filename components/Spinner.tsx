import { View, Text } from 'react-native';
import React from 'react';
import LoadingSpinner from 'react-native-loading-spinner-overlay';
import useTheme from '@/hooks/useTheme';

type Props = { visible: boolean };
const Spinner: React.FC<Props> = ({ visible }) => {
  const { colors } = useTheme();

  return (
    <LoadingSpinner
      visible={visible}
      overlayColor="rgba(245,245,245,0.5)"
      color={colors.primary}
      textStyle={{
        color: colors.onBackground,
        fontWeight: 'normal',
        fontSize: 16,
      }}
      animation="fade"
    />
  );
};

export default Spinner;
