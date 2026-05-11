const expoTenantRegistry = {
  default: {
    id: "default",
    slug: "default",
    appName: "Conexao Base",
    scheme: "conexao-base",
    bundleIdentifier: "com.conexao.base",
    packageName: "com.conexao.base",
    colors: {
      background: "#FEF7FF",
    },
    assets: {
      iconPath: "./clients/default/assets/icon.png",
      splashPath: "./clients/default/assets/splash.png",
    },
  },
  "escola-conexao": {
    id: "escola-conexao",
    slug: "escola-conexao",
    appName: "Conexao Kids",
    scheme: "escola-conexao",
    bundleIdentifier: "com.escolaconexao.app",
    packageName: "com.escolaconexao.app",
    colors: {
      background: "#FEF7FF",
    },
    assets: {
      iconPath: "./clients/escola-conexao/assets/icon.png",
      splashPath: "./clients/escola-conexao/assets/splash.png",
    },
  },
};

function resolveExpoTenantConfig(tenantId) {
  if (!tenantId) {
    return expoTenantRegistry.default;
  }

  return expoTenantRegistry[tenantId] ?? expoTenantRegistry.default;
}

module.exports = {
  expoTenantRegistry,
  resolveExpoTenantConfig,
};
