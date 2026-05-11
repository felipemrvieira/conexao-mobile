import { Box } from "./Box";
import { Text } from "./Text";

type SectionHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
};

export function SectionHeader({
  title,
  description,
  eyebrow,
}: SectionHeaderProps) {
  return (
    <Box gap="xs">
      {eyebrow ? (
        <Text variant="label" color="secondary">
          {eyebrow}
        </Text>
      ) : null}
      <Text variant="headline">{title}</Text>
      {description ? <Text color="mutedText">{description}</Text> : null}
    </Box>
  );
}
