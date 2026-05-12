import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";
import { Card } from "./Card";
import { Text } from "./Text";
import { useTheme } from "../theme";

type ShortcutTileProps = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  onPress?: () => void;
};

export function ShortcutTile({
  label,
  icon,
  accent,
  onPress,
}: ShortcutTileProps) {
  const theme = useTheme();

  return (
    <Pressable onPress={onPress} disabled={!onPress} className="w-[48%]">
      {({ pressed }) => (
        <Card
          style={{
            borderRadius: 32,
            opacity: pressed ? 0.88 : 1,
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: theme.spacing.xl,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.sm,
          }}
        >
          <View
            className="h-14 w-14 items-center justify-center rounded-full"
            style={{ backgroundColor: accent }}
          >
            <Ionicons name={icon} size={28} color={theme.colors.primary} />
          </View>
          <Text variant="label" align="center">
            {label}
          </Text>
        </Card>
      )}
    </Pressable>
  );
}
