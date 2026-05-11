import { Card } from "./Card";
import { Text } from "./Text";

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card style={{ alignItems: "center" }}>
      <Text variant="headline">{title}</Text>
      <Text color="mutedText" align="center">
        {description}
      </Text>
    </Card>
  );
}
