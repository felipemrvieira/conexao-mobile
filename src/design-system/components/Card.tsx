import type { PropsWithChildren } from "react";
import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import { Box } from "./Box";
import { useTheme } from "../theme";

type CardProps = PropsWithChildren<{
  className?: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  active?: boolean;
}>;

export function Card({
  children,
  className,
  style,
  onPress,
  active = false,
}: CardProps) {
  const theme = useTheme();
  const cardNode = (
    <Box
      className={className}
      backgroundColor="surface"
      radius="xl"
      padding="xl"
      borderColor={active ? "primary" : "border"}
      borderWidth={active ? 2 : 1}
      style={[theme.shadows.card, style]}
      gap="md"
    >
      {children}
    </Box>
  );

  if (!onPress) {
    return cardNode;
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.94 : 1,
      })}
    >
      {cardNode}
    </Pressable>
  );
}
