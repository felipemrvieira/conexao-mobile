import Ionicons from "@expo/vector-icons/Ionicons";
import { Box } from "./Box";
import { Text } from "./Text";

type StatusBadgeProps = {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  backgroundColor: string;
  color: string;
};

export function StatusBadge({
  label,
  icon,
  backgroundColor,
  color,
}: StatusBadgeProps) {
  return (
    <Box
      radius="pill"
      className="flex-row items-center gap-2 self-start"
      style={{
        backgroundColor,
        paddingHorizontal: 12,
        paddingVertical: 8,
      }}
    >
      {icon ? <Ionicons name={icon} size={16} color={color} /> : null}
      <Text variant="label" style={{ color }}>
        {label}
      </Text>
    </Box>
  );
}
