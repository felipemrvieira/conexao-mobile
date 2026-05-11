import { Pressable } from "react-native";
import { useTheme } from "../theme";
import { Text } from "./Text";

type ButtonProps = {
  title: string;
  onPress?: () => void;
};

export function Button({ title, onPress }: ButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 52,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: theme.radius.pill,
        backgroundColor: pressed ? theme.colors.secondary : theme.colors.primary,
        paddingHorizontal: theme.spacing.xl,
      })}
    >
      <Text variant="label" style={{ color: theme.colors.buttonText }}>
        {title}
      </Text>
    </Pressable>
  );
}
