import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { Card } from "./Card";
import { Text } from "./Text";
import { useTheme } from "../theme";

type MetricTileProps = {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  iconColor?: string;
  minWidth?: number;
};

export function MetricTile({
  label,
  value,
  icon,
  accent,
  iconColor,
  minWidth = 148,
}: MetricTileProps) {
  const theme = useTheme();

  return (
    <Card
      style={{
        flex: 1,
        minWidth,
        borderRadius: 28,
        padding: theme.spacing.lg,
      }}
    >
      <View className="items-center gap-2">
        <View
          className="h-12 w-12 items-center justify-center rounded-2xl"
          style={{ backgroundColor: accent }}
        >
          <Ionicons
            name={icon}
            size={24}
            color={iconColor ?? theme.colors.primary}
          />
        </View>
        <Text variant="label" color="mutedText" align="center">
          {label}
        </Text>
        <Text variant="headline" align="center">
          {value}
        </Text>
      </View>
    </Card>
  );
}
