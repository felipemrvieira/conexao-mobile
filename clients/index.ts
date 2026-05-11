import { defaultClientAppConfig } from "./default/app.config";
import { escolaConexaoClientAppConfig } from "./escola-conexao/app.config";
import type { RegisteredClient } from "./types";

const registeredClients = {
  default: {
    ...defaultClientAppConfig,
    runtimeAssets: {
      logo: require("./default/assets/logo.png"),
      icon: require("./default/assets/icon.png"),
      splash: require("./default/assets/splash.png"),
    },
  },
  "escola-conexao": {
    ...escolaConexaoClientAppConfig,
    runtimeAssets: {
      logo: require("./escola-conexao/assets/logo.png"),
      icon: require("./escola-conexao/assets/icon.png"),
      splash: require("./escola-conexao/assets/splash.png"),
    },
  },
} satisfies Record<string, RegisteredClient>;

export type ClientId = keyof typeof registeredClients;

export const clients = registeredClients;
export const defaultClientId: ClientId = "default";

export function resolveClientAppConfig(clientId?: string): RegisteredClient {
  if (!clientId) {
    return clients[defaultClientId];
  }

  return clients[clientId as ClientId] ?? clients[defaultClientId];
}

export function isRegisteredClient(clientId?: string): clientId is ClientId {
  return Boolean(clientId && clientId in clients);
}
