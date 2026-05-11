import type { ClientAppConfig } from "../types";
import { defaultTheme } from "./theme";

export const defaultClientAppConfig: ClientAppConfig = {
  appName: "Conexao Base",
  clientId: "default",
  slug: "conexao-base",
  scheme: "conexao-base",
  bundleIdentifier: "com.conexao.base",
  packageName: "com.conexao.base",
  apiBaseUrl: "https://example.invalid/api",
  flags: {},
  assets: {
    iconPath: "./clients/default/assets/icon.png",
    splashPath: "./clients/default/assets/splash.png",
  },
  theme: defaultTheme,
};
