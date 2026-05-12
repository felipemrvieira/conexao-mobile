import Ionicons from "@expo/vector-icons/Ionicons";
import type { PropsWithChildren, ReactNode } from "react";
import { View } from "react-native";
import { useTheme } from "../theme";
import { Box } from "./Box";
import { Text } from "./Text";

type EditorialPosterProps = PropsWithChildren<{
  className?: string;
  minHeight?: number;
  backgroundColor: string;
  badgeLabel?: string;
  badgeBackgroundColor?: string;
  badgeTextColor?: string;
  title?: string;
  subtitle?: string;
  titleColor?: string;
  subtitleColor?: string;
  primaryIconName?: React.ComponentProps<typeof Ionicons>["name"];
  primaryIconBackground?: string;
  primaryIconColor?: string;
  primaryIconRotation?: string;
  secondaryIconName?: React.ComponentProps<typeof Ionicons>["name"];
  secondaryIconBackground?: string;
  secondaryIconColor?: string;
  secondaryIconRotation?: string;
  topRightBlobColor?: string;
  bottomLeftBlobColor?: string;
  footer?: ReactNode;
}>;

export function EditorialPoster({
  children,
  className,
  minHeight = 280,
  backgroundColor,
  badgeLabel,
  badgeBackgroundColor = "rgba(255,255,255,0.18)",
  badgeTextColor,
  title,
  subtitle,
  titleColor,
  subtitleColor = "rgba(255,255,255,0.86)",
  primaryIconName,
  primaryIconBackground = "rgba(255,255,255,0.16)",
  primaryIconColor,
  primaryIconRotation = "-10deg",
  secondaryIconName,
  secondaryIconBackground = "rgba(255,255,255,0.12)",
  secondaryIconColor,
  secondaryIconRotation = "12deg",
  topRightBlobColor = "rgba(255,255,255,0.14)",
  bottomLeftBlobColor = "rgba(255,255,255,0.1)",
  footer,
}: EditorialPosterProps) {
  const theme = useTheme();
  const resolvedTitleColor = titleColor ?? theme.colors.buttonText;
  const resolvedBadgeTextColor = badgeTextColor ?? resolvedTitleColor;
  const resolvedPrimaryIconColor = primaryIconColor ?? resolvedTitleColor;
  const resolvedSecondaryIconColor = secondaryIconColor ?? resolvedTitleColor;

  return (
    <Box
      className={className}
      radius="xl"
      style={{
        minHeight,
        overflow: "hidden",
        backgroundColor,
      }}
    >
      <Box
        style={{
          position: "absolute",
          top: -24,
          right: -12,
          width: 160,
          height: 160,
          borderRadius: 999,
          backgroundColor: topRightBlobColor,
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -28,
          left: -18,
          width: 180,
          height: 180,
          borderRadius: 999,
          backgroundColor: bottomLeftBlobColor,
        }}
      />

      {primaryIconName ? (
        <Box
          style={{
            position: "absolute",
            top: 68,
            left: 28,
            width: 88,
            height: 88,
            borderRadius: 28,
            backgroundColor: primaryIconBackground,
            alignItems: "center",
            justifyContent: "center",
            transform: [{ rotate: primaryIconRotation }],
          }}
        >
          <Ionicons
            name={primaryIconName}
            size={34}
            color={resolvedPrimaryIconColor}
          />
        </Box>
      ) : null}

      {secondaryIconName ? (
        <Box
          style={{
            position: "absolute",
            right: 26,
            bottom: 42,
            width: 74,
            height: 74,
            borderRadius: 24,
            backgroundColor: secondaryIconBackground,
            alignItems: "center",
            justifyContent: "center",
            transform: [{ rotate: secondaryIconRotation }],
          }}
        >
          <Ionicons
            name={secondaryIconName}
            size={28}
            color={resolvedSecondaryIconColor}
          />
        </Box>
      ) : null}

      <View
        className="flex-1"
        style={{
          justifyContent: footer || title || subtitle || children ? "space-between" : "flex-start",
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.xl,
          gap: theme.spacing.lg,
        }}
      >
        <Box className="gap-3">
          {badgeLabel ? (
            <Box
              radius="pill"
              className="self-start"
              style={{
                backgroundColor: badgeBackgroundColor,
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.xs,
              }}
            >
              <Text
                variant="label"
                style={{
                  color: resolvedBadgeTextColor,
                }}
              >
                {badgeLabel}
              </Text>
            </Box>
          ) : null}

          {children}
        </Box>

        {title || subtitle || footer ? (
          <Box className="gap-3">
            {title ? (
              <Text variant="headline" style={{ color: resolvedTitleColor }}>
                {title}
              </Text>
            ) : null}
            {subtitle ? (
              <Text style={{ color: subtitleColor }}>
                {subtitle}
              </Text>
            ) : null}
            {footer}
          </Box>
        ) : null}
      </View>
    </Box>
  );
}
