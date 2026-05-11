import Constants from "expo-constants";

export type AppEnvironment = "development" | "staging" | "production";

type RuntimeExtra = {
  appEnv?: AppEnvironment;
};

const extra = (Constants.expoConfig?.extra ?? {}) as RuntimeExtra;

export const env = {
  appEnv: extra.appEnv ?? "development",
  isDevelopment: (extra.appEnv ?? "development") === "development",
  isStaging: extra.appEnv === "staging",
  isProduction: extra.appEnv === "production",
} as const;
