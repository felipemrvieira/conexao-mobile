import type { PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme";

type ScreenProps = PropsWithChildren<{
  padded?: boolean;
}>;

export function Screen({ children, padded = true }: ScreenProps) {
  const theme = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingHorizontal: padded ? theme.spacing.xl : 0,
        paddingVertical: padded ? theme.spacing.lg : 0,
      }}
    >
      {children}
    </SafeAreaView>
  );
}
