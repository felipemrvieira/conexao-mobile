import type { RegisteredClient } from "../../../clients/types";
import { baseColors } from "../tokens/colors";
import { radius } from "../tokens/radius";
import { spacing } from "../tokens/spacing";
import { typographyScale } from "../tokens/typography";
import type { AppTheme, ThemeMode } from "./types";

export function buildAppTheme(
  client: RegisteredClient,
  mode: ThemeMode = "light",
): AppTheme {
  const light = client.theme.colorModes.light;
  const darkOverrides = client.theme.colorModes.dark ?? {};
  const palette = mode === "dark" ? { ...light, ...darkOverrides } : light;

  return {
    mode,
    colors: {
      primary: palette.primary,
      secondary: palette.secondary,
      background: palette.background,
      surface: palette.surface,
      text: palette.text,
      mutedText: palette.mutedText,
      border: palette.border,
      buttonText: baseColors.white,
    },
    spacing,
    radius,
    typography: {
      families: {
        display: client.theme.typography.displayFontFamily,
        body: client.theme.typography.bodyFontFamily,
      },
      scale: typographyScale,
    },
    client: {
      id: client.clientId,
      name: client.appName,
      slug: client.slug,
      logo: client.runtimeAssets.logo,
      icon: client.runtimeAssets.icon,
      splash: client.runtimeAssets.splash,
      flags: client.flags,
      copy: client.theme.copy,
    },
  };
}
