import type { ConfigContext, ExpoConfig } from "expo/config";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const {
  resolveExpoTenantConfig,
} = require("./src/config/tenant/tenant.registry.expo");

export default ({ config }: ConfigContext): ExpoConfig => {
  const appEnv = process.env.APP_ENV ?? "development";
  const requestedTenantId =
    process.env.EXPO_PUBLIC_TENANT ?? process.env.APP_CLIENT;
  const tenant = resolveExpoTenantConfig(requestedTenantId);

  return {
    ...config,
    name: tenant.appName,
    slug: tenant.slug,
    scheme: tenant.scheme,
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    icon: tenant.assets.iconPath,
    splash: {
      image: tenant.assets.splashPath,
      resizeMode: "contain",
      backgroundColor: tenant.colors.background,
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: tenant.bundleIdentifier,
    },
    android: {
      package: tenant.packageName,
      adaptiveIcon: {
        foregroundImage: tenant.assets.iconPath,
        backgroundColor: tenant.colors.background,
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: tenant.assets.iconPath,
    },
    plugins: ["expo-font"],
    extra: {
      appEnv,
      appTenant: tenant.id,
      appTenantRequested: requestedTenantId ?? null,
      appTenantFallback: tenant.id !== (requestedTenantId ?? "default"),
      appClient: tenant.id,
    },
  };
};
