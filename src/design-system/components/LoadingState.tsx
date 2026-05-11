import { ActivityIndicator } from "react-native";
import { useTheme } from "../theme";
import { Card } from "./Card";
import { Text } from "./Text";

type LoadingStateProps = {
  message: string;
};

export function LoadingState({ message }: LoadingStateProps) {
  const theme = useTheme();

  return (
    <Card style={{ alignItems: "center" }}>
      <ActivityIndicator color={theme.colors.primary} />
      <Text color="mutedText">{message}</Text>
    </Card>
  );
}
