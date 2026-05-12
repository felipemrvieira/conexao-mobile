import type { ComponentProps } from "react";
import { Text as RNText, type StyleProp, type TextStyle } from "react-native";
import { useTheme } from "../theme";
import type { TypographyVariant } from "../tokens/typography";

type TextProps = ComponentProps<typeof RNText> & {
  className?: string;
  variant?: TypographyVariant;
  color?: "primary" | "secondary" | "text" | "mutedText";
  align?: "auto" | "left" | "right" | "center" | "justify";
  weight?: TextStyle["fontWeight"];
  style?: StyleProp<TextStyle>;
};

export function Text({
  children,
  className,
  variant = "body",
  color = "text",
  align,
  weight,
  style,
  ...rest
}: TextProps) {
  const theme = useTheme();
  const scale = theme.typography.scale[variant];
  const fontFamily =
    variant === "display" || variant === "headline"
      ? theme.typography.families.display
      : theme.typography.families.body;

  return (
    <RNText
      {...rest}
      className={className}
      style={[
        {
          color: theme.colors[color],
          fontFamily,
          fontSize: scale.fontSize,
          lineHeight: scale.lineHeight,
          fontWeight: weight ?? scale.fontWeight,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
