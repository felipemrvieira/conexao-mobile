import Ionicons from "@expo/vector-icons/Ionicons";
import { Platform } from "react-native";
import { Pressable, View } from "react-native";
import { Card } from "./Card";
import { Text } from "./Text";
import { useTheme } from "../theme";

type ShortcutTileProps = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  iconColor?: string;
  width?: number;
  onPress?: () => void;
};

export function ShortcutTile({
  label,
  icon,
  accent,
  iconColor,
  width,
  onPress,
}: ShortcutTileProps) {
  const theme = useTheme();
  const tileShadow =
    Platform.select({
      ios: {
        shadowColor: "#63448F",
        shadowOpacity: 0.06,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 10 },
      },
      android: {
        elevation: 20,
      },
      default: {},
    }) ?? {};

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => ({
        width,
        opacity: pressed ? 0.92 : 1,
        transform: [{ scale: pressed ? 0.96 : 1 }],
      })}
    >
      {({ pressed }) => (
        <Card
          style={{
            borderRadius: 32,
            width: 160,
            minHeight: 148,
            opacity: pressed ? 0.96 : 1,
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: theme.spacing.xl,
            paddingHorizontal: theme.spacing.xl,
            gap: 12,
            backgroundColor: "#ffffff",
            borderColor: "rgba(215, 186, 255, 0.18)",
            borderWidth: 1,
            ...tileShadow,
          }}
        >
          <View
            className="h-14 w-14 items-center justify-center rounded-full"
            style={{ backgroundColor: accent }}
          >
            <Ionicons
              name={icon}
              size={30}
              color={iconColor ?? theme.colors.primary}
            />
          </View>
          <Text
            variant="label"
            align="center"
            style={{ color: theme.colors.text }}
          >
            {label}
          </Text>
        </Card>
      )}
    </Pressable>
  );
}
