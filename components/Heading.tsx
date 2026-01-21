import React, { memo } from "react";
import { StyleSheet, Text } from "react-native";
import useTheme from "@/hooks/useTheme";

type Props = {
  children: React.ReactNode;
};

function Heading({ children }: Props) {
  const { colors } = useTheme();
  return (
    <Text style={[styles.header, { color: colors.onBackground }]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    lineHeight: 33,
    fontWeight: "800",
    textTransform: "capitalize",
  },
});

export default memo(Heading);
