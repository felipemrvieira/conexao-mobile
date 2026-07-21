import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { Text } from "./Text";
import { useTheme } from "../theme";

type HomeEditorialHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function HomeEditorialHeader({
  eyebrow,
  title,
  description,
}: HomeEditorialHeaderProps) {
  const theme = useTheme();

  return (
    <View
      className="relative overflow-hidden"
      style={{
        paddingTop: theme.spacing.lg,
        paddingBottom: theme.spacing["2xl"],
      }}
    >
      <View
        className="absolute right-[-18] top-[-20] opacity-10"
        style={{ transform: [{ rotate: "10deg" }] }}
      >
        <Ionicons name="sparkles" size={176} color={theme.colors.primary} />
      </View>

      <View
        className="absolute right-10 top-10 opacity-10"
        style={{ transform: [{ rotate: "-12deg" }] }}
      >
        <Ionicons name="star" size={72} color={theme.colors.primary} />
      </View>

      <View>
        <Text variant="label" color="primary" style={{ marginBottom: 4 }}>
          {eyebrow}
        </Text>
        <Text
          variant="display"
          style={{
            maxWidth: 272,
            color: theme.colors.primary,
            fontSize: 48,
            lineHeight: 56,
            marginBottom: 8,
          }}
        >
          {title}
        </Text>
        <Text
          color="mutedText"
          style={{
            maxWidth: 320,
            fontSize: 18,
            lineHeight: 28,
          }}
        >
          {description}
        </Text>
      </View>
    </View>
  );
}
