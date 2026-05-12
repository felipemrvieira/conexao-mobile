import type { radius } from "../tokens/radius";
import type { shadows } from "../tokens/shadows";
import type { spacing } from "../tokens/spacing";
import type { typographyScale } from "../tokens/typography";
import type { TenantDefinition } from "../../config/tenant/tenant.types";

export type ThemeMode = "light" | "dark";

export type ThemeColors = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  buttonText: string;
};

export type AppTheme = {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
  typography: {
    families: {
      display: {
        regular: string;
        semibold: string;
        bold: string;
      };
      body: {
        regular: string;
        medium: string;
        semibold: string;
        bold: string;
        italic: string;
      };
    };
    scale: typeof typographyScale;
  };
  tenant: {
    id: TenantDefinition["id"];
    slug: TenantDefinition["slug"];
    appName: TenantDefinition["appName"];
    schoolName: TenantDefinition["schoolName"];
    slogan: TenantDefinition["slogan"];
    logo: TenantDefinition["assets"]["logo"];
    icon: TenantDefinition["assets"]["icon"];
    splash: TenantDefinition["assets"]["splash"];
    featureFlags: TenantDefinition["featureFlags"];
    moduleConfig: TenantDefinition["moduleConfig"];
  };
};
