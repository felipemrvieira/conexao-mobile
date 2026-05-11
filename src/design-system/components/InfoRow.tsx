import { View } from "react-native";
import { useTheme } from "../theme";
import { Text } from "./Text";

type InfoRowProps = {
  label: string;
  value: string;
};

export function InfoRow({ label, value }: InfoRowProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: theme.spacing.md,
      }}
    >
      <Text variant="label" color="mutedText">
        {label}
      </Text>
      <Text color="text" align="right" style={{ flex: 1 }}>
        {value}
      </Text>
    </View>
  );
}
