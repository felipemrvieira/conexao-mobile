import type { typographyScale } from "../tokens/typography";
import type { spacing } from "../tokens/spacing";
import type { radius } from "../tokens/radius";
import type { ClientFlags, RegisteredClient } from "../../../clients/types";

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

export type ThemeTypography = {
  families: {
    display: string;
    body: string;
  };
  scale: typeof typographyScale;
};

export type AppTheme = {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: ThemeTypography;
  client: {
    id: string;
    name: string;
    slug: string;
    logo: RegisteredClient["runtimeAssets"]["logo"];
    icon: RegisteredClient["runtimeAssets"]["icon"];
    splash: RegisteredClient["runtimeAssets"]["splash"];
    flags: ClientFlags;
    copy: RegisteredClient["theme"]["copy"];
  };
};
