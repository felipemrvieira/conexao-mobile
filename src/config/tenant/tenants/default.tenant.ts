import type { TenantDefinition } from "../tenant.types";

export const defaultTenant: TenantDefinition = {
  id: "default",
  slug: "default",
  appName: "Conexao Base",
  schoolName: "Escola Base",
  slogan: "Uma base white-label para evoluir com clareza",
  colors: {
    primary: "#4B2C76",
    secondary: "#006A6A",
    background: "#FEF7FF",
    surface: "#F7F1F8",
    text: "#1D1B20",
    mutedText: "#5A5460",
    border: "#D7CDE0",
  },
  assets: {
    logo: require("../../../../clients/default/assets/logo.png"),
    icon: require("../../../../clients/default/assets/icon.png"),
    splash: require("../../../../clients/default/assets/splash.png"),
    iconPath: "./clients/default/assets/icon.png",
    splashPath: "./clients/default/assets/splash.png",
  },
  featureFlags: {
    home: true,
    announcements: true,
    calendar: true,
    dailyReports: true,
    pedagogicalActivities: true,
    gallery: true,
    messages: false,
    notifications: false,
    studentProfile: true,
    schoolInfo: true,
  },
  moduleConfig: {
    dailyReports: {
      meals: true,
      nap: true,
      diaper: true,
      mood: true,
      medication: false,
    },
    pedagogy: {
      framework: "BNCC",
      showLearningObjectives: true,
    },
    messages: {
      directTeacherChat: false,
      secretaryOnly: true,
    },
  },
  apiBaseUrl: "https://example.invalid/api",
};
