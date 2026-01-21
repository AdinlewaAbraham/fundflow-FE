import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { useTheme } from "react-native-paper";
import Typography, { TypeScaleLabel } from "@/constants/Typography";

type Variant = TypeScaleLabel;

export type TextProps = RNTextProps & {
  variant?: Variant;
};

export function Text({ variant = "h6", style, ...props }: TextProps) {
  const { colors } = useTheme();

  return (
    <RNText
      {...props}
      style={[
        { color: colors.onBackground },
        {
          fontSize: Typography.fontSize[variant],
          lineHeight: Typography.lineHeight[variant],
        },
        style,
        { fontFamily: "" },
      ]}
    />
  );
}

export function MonoText({ variant = "h6", style, ...props }: TextProps) {
  const { colors } = useTheme();

  return (
    <RNText
      {...props}
      style={[
        { color: colors.onBackground },
        {
          fontSize: Typography.fontSize[variant],
          lineHeight: Typography.lineHeight[variant],
        },
        style,
        { fontFamily: "SpaceMono" },
      ]}
    />
  );
}
