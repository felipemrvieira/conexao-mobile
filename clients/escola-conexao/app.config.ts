import type { ClientAppConfig } from "../types";
import { escolaConexaoTheme } from "./theme";

export const escolaConexaoClientAppConfig: ClientAppConfig = {
  appName: "Escola Conexao",
  clientId: "escola-conexao",
  slug: "escola-conexao",
  scheme: "escola-conexao",
  bundleIdentifier: "com.escolaconexao.app",
  packageName: "com.escolaconexao.app",
  apiBaseUrl: "https://example.invalid/api",
  flags: {},
  assets: {
    iconPath: "./clients/escola-conexao/assets/icon.png",
    splashPath: "./clients/escola-conexao/assets/splash.png",
  },
  theme: escolaConexaoTheme,
};
