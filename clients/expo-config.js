const expoClients = {
  default: {
    appName: "Conexao Base",
    clientId: "default",
    slug: "conexao-base",
    scheme: "conexao-base",
    bundleIdentifier: "com.conexao.base",
    packageName: "com.conexao.base",
    assets: {
      iconPath: "./clients/default/assets/icon.png",
      splashPath: "./clients/default/assets/splash.png",
    },
    theme: {
      colorModes: {
        light: {
          background: "#FEF7FF",
        },
      },
    },
  },
  "escola-conexao": {
    appName: "Escola Conexao",
    clientId: "escola-conexao",
    slug: "escola-conexao",
    scheme: "escola-conexao",
    bundleIdentifier: "com.escolaconexao.app",
    packageName: "com.escolaconexao.app",
    assets: {
      iconPath: "./clients/escola-conexao/assets/icon.png",
      splashPath: "./clients/escola-conexao/assets/splash.png",
    },
    theme: {
      colorModes: {
        light: {
          background: "#FEF7FF",
        },
      },
    },
  },
};

function resolveExpoClientConfig(clientId) {
  if (!clientId) {
    return expoClients.default;
  }

  return expoClients[clientId] ?? expoClients.default;
}

module.exports = {
  expoClients,
  resolveExpoClientConfig,
};
