import type { ComponentProps } from "react";
import { Text as RNText, type StyleProp, type TextStyle } from "react-native";
import { useTheme } from "../theme";
import type { TypographyVariant } from "../tokens/typography";
import type { AppTheme } from "../theme";

type TextProps = ComponentProps<typeof RNText> & {
  className?: string;
  variant?: TypographyVariant;
  color?: "primary" | "secondary" | "text" | "mutedText";
  align?: "auto" | "left" | "right" | "center" | "justify";
  weight?: TextStyle["fontWeight"];
  style?: StyleProp<TextStyle>;
};

function resolveFontFamily(
  theme: AppTheme,
  variant: TypographyVariant,
  requestedWeight: TextStyle["fontWeight"] | undefined,
  fontStyle: TextStyle["fontStyle"] | undefined,
) {
  const numericWeight =
    typeof requestedWeight === "string"
      ? Number.parseInt(requestedWeight, 10)
      : requestedWeight ?? 400;

  if (variant === "display" || variant === "headline") {
    if (numericWeight >= 700) {
      return theme.typography.families.display.bold;
    }

    if (numericWeight >= 600) {
      return theme.typography.families.display.semibold;
    }

    return theme.typography.families.display.regular;
  }

  if (fontStyle === "italic") {
    return theme.typography.families.body.italic;
  }

  if (numericWeight >= 700) {
    return theme.typography.families.body.bold;
  }

  if (numericWeight >= 600) {
    return theme.typography.families.body.semibold;
  }

  if (numericWeight >= 500) {
    return theme.typography.families.body.medium;
  }

  return theme.typography.families.body.regular;
}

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
  const resolvedWeight = weight ?? scale.fontWeight;
  const flattenedStyle = style
    ? (Array.isArray(style)
        ? Object.assign({}, ...style)
        : style) as TextStyle
    : undefined;
  const fontFamily = resolveFontFamily(
    theme,
    variant,
    resolvedWeight,
    flattenedStyle?.fontStyle,
  );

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
          fontWeight: undefined,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
