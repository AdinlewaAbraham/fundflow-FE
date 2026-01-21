import React, { useContext } from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import useTheme from '@/hooks/useTheme';

interface DashedLineProps {
  height: number;

  style?: ViewStyle;
  testID?: string;
}

const DashedLine: React.FC<DashedLineProps> = ({ height, style, testID }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        {
          height: height,
          borderColor: colors.mutedContainer,
          ...style,
        },
        styles.dashedLine,
      ]}
      testID={testID}
    />
  );
};

export default DashedLine;

const styles = StyleSheet.create({
  dashedLine: { borderStyle: 'dashed', borderWidth: 1 },
});
