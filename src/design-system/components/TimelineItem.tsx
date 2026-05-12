import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { useTheme } from "../theme";
import { Box } from "./Box";
import { Card } from "./Card";
import { Text } from "./Text";

type TimelineItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  time: string;
  description: string;
  hideConnector?: boolean;
};

export function TimelineItem({
  icon,
  title,
  time,
  description,
  hideConnector = false,
}: TimelineItemProps) {
  const theme = useTheme();

  return (
    <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
      <View style={{ alignItems: "center", width: 40 }}>
        <Box
          radius="pill"
          borderColor="border"
          borderWidth={2}
          backgroundColor="surface"
          className="h-10 w-10 items-center justify-center"
        >
          <Ionicons name={icon} size={18} color={theme.colors.primary} />
        </Box>

        {!hideConnector ? (
          <View
            style={{
              flex: 1,
              width: 2,
              backgroundColor: "#eddcff",
              marginTop: theme.spacing.xs,
            }}
          />
        ) : null}
      </View>

      <Card
        style={{
          flex: 1,
          padding: theme.spacing.lg,
          borderRadius: 24,
          ...theme.shadows.card,
        }}
      >
        <View
          className="flex-row items-start justify-between gap-3"
          style={{ marginBottom: theme.spacing.xs }}
        >
          <Text variant="headline">{title}</Text>
          <Text variant="label" color="mutedText">
            {time}
          </Text>
        </View>
        <Text color="mutedText">{description}</Text>
      </Card>
    </View>
  );
}
