import type { TenantDefinition } from "../tenant.types";

export const escolaConexaoTenant: TenantDefinition = {
  id: "escola-conexao",
  slug: "escola-conexao",
  appName: "Conexao Kids",
  schoolName: "Escola Conexao",
  slogan: "Cuidar, aprender e crescer juntos",
  colors: {
    primary: "#4B2C76",
    secondary: "#006A6A",
    background: "#FEF7FF",
    surface: "#F3ECF3",
    text: "#1D1B20",
    mutedText: "#4A4550",
    border: "#D7BAFF",
  },
  assets: {
    logo: require("../../../../clients/escola-conexao/assets/logo.png"),
    icon: require("../../../../clients/escola-conexao/assets/icon.png"),
    splash: require("../../../../clients/escola-conexao/assets/splash.png"),
    iconPath: "./clients/escola-conexao/assets/icon.png",
    splashPath: "./clients/escola-conexao/assets/splash.png",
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
