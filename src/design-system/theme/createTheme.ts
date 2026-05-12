import { currentTenant } from "../../config/tenant/currentTenant";
import type { TenantDefinition } from "../../config/tenant/tenant.types";
import { baseColors } from "../tokens/colors";
import { radius } from "../tokens/radius";
import { shadows } from "../tokens/shadows";
import { spacing } from "../tokens/spacing";
import { typographyScale } from "../tokens/typography";
import type { AppTheme, ThemeMode } from "./theme.types";

export function createTheme(
  tenant: TenantDefinition = currentTenant,
  mode: ThemeMode = "light",
): AppTheme {
  return {
    mode,
    colors: {
      primary: tenant.colors.primary,
      secondary: tenant.colors.secondary,
      background: tenant.colors.background,
      surface: tenant.colors.surface,
      text: tenant.colors.text,
      mutedText: tenant.colors.mutedText,
      border: tenant.colors.border,
      buttonText: baseColors.white,
    },
    spacing,
    radius,
    shadows,
    typography: {
      families: {
        display: {
          regular: "Quicksand_400Regular",
          semibold: "Quicksand_600SemiBold",
          bold: "Quicksand_700Bold",
        },
        body: {
          regular: "PlusJakartaSans_400Regular",
          medium: "PlusJakartaSans_500Medium",
          semibold: "PlusJakartaSans_600SemiBold",
          bold: "PlusJakartaSans_700Bold",
          italic: "PlusJakartaSans_400Regular_Italic",
        },
      },
      scale: typographyScale,
    },
    tenant: {
      id: tenant.id,
      slug: tenant.slug,
      appName: tenant.appName,
      schoolName: tenant.schoolName,
      slogan: tenant.slogan,
      logo: tenant.assets.logo,
      icon: tenant.assets.icon,
      splash: tenant.assets.splash,
      featureFlags: tenant.featureFlags,
      moduleConfig: tenant.moduleConfig,
    },
  };
}
