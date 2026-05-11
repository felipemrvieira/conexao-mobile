import { Card } from "./Card";
import { Button } from "./Button";
import { Text } from "./Text";

type ErrorStateProps = {
  title: string;
  description: string;
  onRetry?: () => void;
};

export function ErrorState({
  title,
  description,
  onRetry,
}: ErrorStateProps) {
  return (
    <Card style={{ alignItems: "center" }}>
      <Text variant="headline">{title}</Text>
      <Text color="mutedText" align="center">
        {description}
      </Text>
      {onRetry ? (
        <Button title="Tentar novamente" variant="ghost" onPress={onRetry} />
      ) : null}
    </Card>
  );
}
