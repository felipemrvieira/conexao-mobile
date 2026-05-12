import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";
import { Box } from "./Box";
import { Text } from "./Text";
import { useTheme } from "../theme";

type EditorialActionCardProps = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  tone?: "primary" | "secondary";
  onPress?: () => void;
};

export function EditorialActionCard({
  title,
  description,
  icon,
  tone = "primary",
  onPress,
}: EditorialActionCardProps) {
  const theme = useTheme();
  const backgroundColor =
    tone === "secondary" ? theme.colors.secondary : theme.colors.primary;

  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <Box
          radius="xl"
          style={{
            flex: 1,
            backgroundColor,
            paddingHorizontal: theme.spacing.xl,
            paddingVertical: theme.spacing.xl,
            opacity: pressed ? 0.82 : 1,
            ...theme.shadows.card,
          }}
        >
          <View className="flex-row items-center justify-between gap-3">
            <Box gap="xs" style={{ flex: 1 }}>
              <Text variant="headline" style={{ color: theme.colors.buttonText }}>
                {title}
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.82)" }}>
                {description}
              </Text>
            </Box>
            <Box
              radius="pill"
              className="h-12 w-12 items-center justify-center"
              style={{
                backgroundColor: "rgba(255,255,255,0.18)",
              }}
            >
              <Ionicons
                name={icon}
                size={24}
                color={theme.colors.buttonText}
              />
            </Box>
          </View>
        </Box>
      )}
    </Pressable>
  );
}
