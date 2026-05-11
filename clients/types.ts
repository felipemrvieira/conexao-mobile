export type AppEnvironment = "development" | "staging" | "production";

export type ClientFlags = Record<string, boolean | number | string | null>;

export type ClientColorMode = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
};

export type ClientThemeDefinition = {
  colorModes: {
    light: ClientColorMode;
    dark?: Partial<ClientColorMode>;
  };
  typography: {
    displayFontFamily: string;
    bodyFontFamily: string;
  };
  copy: {
    welcomeEyebrow: string;
    welcomeMessage: string;
  };
};

export type ClientRuntimeAssets = {
  logo: number;
  icon: number;
  splash: number;
};

export type ClientAppConfig = {
  appName: string;
  clientId: string;
  slug: string;
  scheme: string;
  bundleIdentifier: string;
  packageName: string;
  apiBaseUrl: string;
  flags: ClientFlags;
  assets: {
    iconPath: string;
    splashPath: string;
  };
  theme: ClientThemeDefinition;
};

export type RegisteredClient = ClientAppConfig & {
  runtimeAssets: ClientRuntimeAssets;
};
