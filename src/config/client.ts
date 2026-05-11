import Constants from "expo-constants";
import {
  clients,
  defaultClientId,
  resolveClientAppConfig,
  type ClientId,
} from "../../clients/index";
import { buildAppTheme } from "../design-system/theme/buildAppTheme";

type RuntimeExtra = {
  appClient?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as RuntimeExtra;
const requestedClientId = extra.appClient;
const resolvedClient = resolveClientAppConfig(requestedClientId);

export const clientConfig = resolvedClient;
export const currentClientId = resolvedClient.clientId as ClientId;
export const availableClients = Object.keys(clients) as ClientId[];
export const appTheme = buildAppTheme(resolvedClient);
