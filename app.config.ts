import type { ConfigContext, ExpoConfig } from "expo/config";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { resolveExpoClientConfig } = require("./clients/expo-config");

export default ({ config }: ConfigContext): ExpoConfig => {
  const appEnv = process.env.APP_ENV ?? "development";
  const requestedClientId = process.env.APP_CLIENT;
  const client = resolveExpoClientConfig(requestedClientId);

  return {
    ...config,
    name: client.appName,
    slug: client.slug,
    scheme: client.scheme,
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    icon: client.assets.iconPath,
    splash: {
      image: client.assets.splashPath,
      resizeMode: "contain",
      backgroundColor: client.theme.colorModes.light.background,
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: client.bundleIdentifier,
    },
    android: {
      package: client.packageName,
      adaptiveIcon: {
        foregroundImage: client.assets.iconPath,
        backgroundColor: client.theme.colorModes.light.background,
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: client.assets.iconPath,
    },
    plugins: ["expo-font"],
    extra: {
      appEnv,
      appClient: client.clientId,
      appClientRequested: requestedClientId ?? null,
      appClientFallback: client.clientId !== (requestedClientId ?? "default"),
    },
  };
};
