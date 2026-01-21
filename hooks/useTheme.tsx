import { useTheme as useThemePaper } from "react-native-paper";
import { $DeepPartial } from "@callstack/react-theme-provider";
import { Theme } from "@/providers/theme";

function useTheme<T = Theme>(overrides?: $DeepPartial<T>): T {
  return useThemePaper<T>(overrides);
}

export default useTheme;
