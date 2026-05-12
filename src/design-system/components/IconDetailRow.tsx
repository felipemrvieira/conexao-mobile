import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { Box } from "./Box";
import { Text } from "./Text";
import { useTheme } from "../theme";

type IconDetailRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  iconBackground?: string;
  iconColor?: string;
};

export function IconDetailRow({
  icon,
  label,
  value,
  iconBackground,
  iconColor,
}: IconDetailRowProps) {
  const theme = useTheme();

  return (
    <View className="flex-row items-center gap-2">
      <Box
        radius="lg"
        className="h-9 w-9 items-center justify-center"
        style={{
          backgroundColor: iconBackground ?? theme.colors.background,
          borderWidth: iconBackground ? 0 : 1,
          borderColor: iconBackground ? "transparent" : theme.colors.border,
        }}
      >
        <Ionicons
          name={icon}
          size={16}
          color={iconColor ?? theme.colors.primary}
        />
      </Box>
      <View style={{ flex: 1 }}>
        <Text variant="label" color="mutedText">
          {label}
        </Text>
        <Text>{value}</Text>
      </View>
    </View>
  );
}
