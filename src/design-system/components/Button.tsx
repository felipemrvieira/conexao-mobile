import { Pressable } from "react-native";
import { useTheme } from "../theme";
import { Text } from "./Text";

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  textClassName?: string;
};

export function Button({
  title,
  onPress,
  variant = "primary",
  className,
  textClassName,
}: ButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      className={className}
      style={({ pressed }) => {
        const backgroundColor =
          variant === "primary"
            ? pressed
              ? theme.colors.secondary
              : theme.colors.primary
            : variant === "secondary"
              ? pressed
                ? theme.colors.primary
                : theme.colors.secondary
              : theme.colors.background;

        return {
          minHeight: 52,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: theme.radius.pill,
          backgroundColor,
          paddingHorizontal: theme.spacing.xl,
          borderWidth: variant === "ghost" ? 1 : 0,
          borderColor: variant === "ghost" ? theme.colors.border : undefined,
        };
      }}
    >
      <Text
        className={textClassName}
        variant="label"
        style={{
          color:
            variant === "ghost" ? theme.colors.primary : theme.colors.buttonText,
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
