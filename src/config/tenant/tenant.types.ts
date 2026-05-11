export type TenantFeatureFlags = {
  home: boolean;
  announcements: boolean;
  calendar: boolean;
  dailyReports: boolean;
  pedagogicalActivities: boolean;
  gallery: boolean;
  messages: boolean;
  notifications: boolean;
  studentProfile: boolean;
  schoolInfo: boolean;
};

export type TenantModuleConfig = {
  dailyReports: {
    meals: boolean;
    nap: boolean;
    diaper: boolean;
    mood: boolean;
    medication: boolean;
  };
  pedagogy: {
    framework: string;
    showLearningObjectives: boolean;
  };
  messages: {
    directTeacherChat: boolean;
    secretaryOnly: boolean;
  };
};

export type TenantColors = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
};

export type TenantAssets = {
  logo: number;
  icon: number;
  splash: number;
  iconPath: string;
  splashPath: string;
};

export type TenantDefinition = {
  id: string;
  slug: string;
  appName: string;
  schoolName: string;
  slogan: string;
  colors: TenantColors;
  assets: TenantAssets;
  featureFlags: TenantFeatureFlags;
  moduleConfig: TenantModuleConfig;
  apiBaseUrl: string;
};

export type ExpoTenantConfig = Pick<
  TenantDefinition,
  "id" | "slug" | "appName" | "colors"
> & {
  scheme: string;
  bundleIdentifier: string;
  packageName: string;
  assets: Pick<TenantAssets, "iconPath" | "splashPath">;
};
