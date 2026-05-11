import { Alert, View } from "react-native";
import { clientConfig } from "../config/client";
import { env } from "../config/env";
import { Box, Button, Logo, Screen, Text } from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { shadows } from "../design-system/tokens/shadows";

export function WelcomeScreen() {
  const theme = useTheme();

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Box gap="xl">
          <Box
            backgroundColor="surface"
            radius="xl"
            padding="xl"
            gap="lg"
            borderColor="border"
            borderWidth={1}
            style={shadows.card}
          >
            <Logo />
            <Box gap="sm">
              <Text variant="label" color="secondary">
                {theme.client.copy.welcomeEyebrow}
              </Text>
              <Text variant="display">{clientConfig.appName}</Text>
              <Text color="mutedText">{theme.client.copy.welcomeMessage}</Text>
            </Box>

            <Box gap="sm">
              <Text variant="label">Cliente atual</Text>
              <Text>{clientConfig.clientId}</Text>
              <Text color="mutedText">Ambiente: {env.appEnv}</Text>
            </Box>

            <Box gap="sm">
              <Text variant="label">Cores carregadas</Text>
              <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                {[
                  { label: "Primary", value: theme.colors.primary },
                  { label: "Secondary", value: theme.colors.secondary },
                  { label: "Background", value: theme.colors.background },
                ].map((item) => (
                  <Box key={item.label} style={{ flex: 1 }} gap="xs">
                    <Box
                      radius="lg"
                      style={{
                        height: 56,
                        backgroundColor: item.value,
                        borderWidth: 1,
                        borderColor: theme.colors.border,
                      }}
                    />
                    <Text variant="label">{item.label}</Text>
                    <Text color="mutedText">{item.value}</Text>
                  </Box>
                ))}
              </View>
            </Box>

            <Button
              title="Validar estrutura"
              onPress={() =>
                Alert.alert(
                  "Arquitetura pronta",
                  "Tema, nome e assets estao vindo da configuracao do cliente atual.",
                )
              }
            />
          </Box>
        </Box>
      </View>
    </Screen>
  );
}
