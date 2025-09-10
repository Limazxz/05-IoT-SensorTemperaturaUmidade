import { useColorScheme } from "react-native";
import { useMemo } from "react";
import { darkTheme } from "../themes/dark";
import { lightTheme } from "../themes/light";

export const useTheme = () => {
  const scheme = useColorScheme();
  return useMemo(() => (scheme === "dark" ? darkTheme : lightTheme), [scheme]);
};
