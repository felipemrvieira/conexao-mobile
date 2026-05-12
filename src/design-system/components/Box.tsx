import type { PropsWithChildren } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "../theme";
import type { AppTheme } from "../theme";
import type { RadiusToken } from "../tokens/radius";
import type { SpacingToken } from "../tokens/spacing";

type ThemeColorKey = keyof AppTheme["colors"];

type BoxProps = PropsWithChildren<{
  className?: string;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: ThemeColorKey;
  padding?: SpacingToken | number;
  gap?: SpacingToken | number;
  radius?: RadiusToken | number;
  borderColor?: ThemeColorKey;
  borderWidth?: number;
}>;

function resolveSpace(
  value: SpacingToken | number | undefined,
  theme: AppTheme,
): number | undefined {
  if (value === undefined) {
    return undefined;
  }

  return typeof value === "number" ? value : theme.spacing[value];
}

function resolveRadius(
  value: RadiusToken | number | undefined,
  theme: AppTheme,
): number | undefined {
  if (value === undefined) {
    return undefined;
  }

  return typeof value === "number" ? value : theme.radius[value];
}

export function Box({
  children,
  className,
  style,
  backgroundColor,
  padding,
  gap,
  radius,
  borderColor,
  borderWidth,
}: BoxProps) {
  const theme = useTheme();

  return (
    <View
      className={className}
      style={[
        {
          backgroundColor: backgroundColor
            ? theme.colors[backgroundColor]
            : undefined,
          padding: resolveSpace(padding, theme),
          gap: resolveSpace(gap, theme),
          borderRadius: resolveRadius(radius, theme),
          borderColor: borderColor ? theme.colors[borderColor] : undefined,
          borderWidth,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
