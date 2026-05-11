import type { PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Box } from "./Box";
import { useTheme } from "../theme";

type CardProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export function Card({ children, style }: CardProps) {
  const theme = useTheme();

  return (
    <Box
      backgroundColor="surface"
      radius="xl"
      padding="xl"
      borderColor="border"
      borderWidth={1}
      style={[theme.shadows.card, style]}
      gap="md"
    >
      {children}
    </Box>
  );
}
