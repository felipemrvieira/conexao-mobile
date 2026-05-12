import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, ScrollView, View } from "react-native";
import { currentTenant } from "../config/tenant/currentTenant";
import {
  Box,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  SectionHeader,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import { getSchoolInfo } from "../services/schoolInfo.service";

function ActionTile({
  icon,
  label,
  tone = "primary",
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  tone?: "primary" | "secondary";
}) {
  const theme = useTheme();
  const iconColor =
    tone === "secondary" ? theme.colors.secondary : theme.colors.primary;

  return (
    <Pressable>
      {({ pressed }) => (
        <Box
          backgroundColor="surface"
          radius="xl"
          style={{
            flex: 1,
            minHeight: 112,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.lg,
            opacity: pressed ? 0.78 : 1,
            ...theme.shadows.card,
          }}
          borderColor="border"
          borderWidth={1}
          gap="sm"
        >
          <Ionicons name={icon} size={28} color={iconColor} />
          <Text variant="label" align="center">
            {label}
          </Text>
        </Box>
      )}
    </Pressable>
  );
}

function SocialTile({
  icon,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}) {
  const theme = useTheme();

  return (
    <Pressable>
      {({ pressed }) => (
        <Box
          backgroundColor="surface"
          radius="pill"
          borderColor="border"
          borderWidth={1}
          style={{
            width: 56,
            height: 56,
            alignItems: "center",
            justifyContent: "center",
            opacity: pressed ? 0.78 : 1,
            ...theme.shadows.card,
          }}
        >
          <Ionicons name={icon} size={24} color={theme.colors.primary} />
          <Text
            variant="label"
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              opacity: 0,
            }}
          >
            {label}
          </Text>
        </Box>
      )}
    </Pressable>
  );
}

function PhotoPlaceholder({
  title,
  subtitle,
  height,
}: {
  title: string;
  subtitle: string;
  height: number;
}) {
  const theme = useTheme();

  return (
    <Box
      radius="xl"
      style={{
        height,
        overflow: "hidden",
        backgroundColor: theme.colors.primary,
      }}
    >
      <Box
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      />
      <Box
        style={{
          position: "absolute",
          top: -32,
          right: -12,
          width: 148,
          height: 148,
          borderRadius: 999,
          backgroundColor: "rgba(111,247,246,0.22)",
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -24,
          left: -16,
          width: 124,
          height: 124,
          borderRadius: 999,
          backgroundColor: "rgba(255,224,135,0.24)",
        }}
      />
      <Box
        style={{
          flex: 1,
          justifyContent: "flex-end",
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.xl,
        }}
        gap="xs"
      >
        <Text variant="headline" style={{ color: theme.colors.buttonText }}>
          {title}
        </Text>
        <Text style={{ color: "rgba(255,255,255,0.86)" }}>{subtitle}</Text>
      </Box>
    </Box>
  );
}

export function SchoolInfoScreen() {
  const theme = useTheme();
  const { data: info, loading, error, reload } = useAsyncData({
    loader: getSchoolInfo,
    initialData: null,
    errorMessage: "Nao foi possivel carregar as informacoes da escola.",
  });

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.xl,
        }}
      >
        {loading ? (
          <LoadingState message="Carregando informacoes da escola..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : info ? (
          <>
            <PhotoPlaceholder
              title={currentTenant.schoolName}
              subtitle="Excelencia em educacao infantil com acolhimento, seguranca e intencionalidade pedagogica."
              height={280}
            />

            <View style={{ gap: theme.spacing.lg }}>
              <Card>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: theme.spacing.md,
                  }}
                >
                  <Box gap="xs" style={{ flex: 1 }}>
                    <Text variant="label" color="secondary">
                      Lideranca pedagogica
                    </Text>
                    <Text variant="display">{info.coordinatorName}</Text>
                    <Text color="mutedText">
                      Coordenacao dedicada ao desenvolvimento integral, a escuta das familias e a consistencia da proposta pedagógica.
                    </Text>
                  </Box>
                  <Box
                    backgroundColor="background"
                    radius="pill"
                    style={{
                      width: 56,
                      height: 56,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Ionicons
                      name="ribbon"
                      size={28}
                      color={theme.colors.primary}
                    />
                  </Box>
                </View>
              </Card>

              <Card>
                <SectionHeader
                  eyebrow="Atendimento"
                  title="Canais de contato"
                  description="Acesso rapido aos principais pontos de relacionamento com a escola."
                />
                <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                  <ActionTile icon="call" label="Ligar" />
                  <ActionTile icon="logo-whatsapp" label="WhatsApp" tone="secondary" />
                  <ActionTile icon="mail" label="E-mail" />
                </View>
                <Box gap="sm">
                  <Text variant="label" color="mutedText">
                    Contatos institucionais
                  </Text>
                  <Text>{info.contactPhone}</Text>
                  <Text>{info.whatsApp}</Text>
                  <Text>{info.contactEmail}</Text>
                </Box>
              </Card>
            </View>

            <Box
              backgroundColor="primary"
              radius="xl"
              style={{
                overflow: "hidden",
                paddingTop: theme.spacing.xl + theme.spacing.sm,
                paddingHorizontal: theme.spacing.xl,
                paddingBottom: theme.spacing.xl,
              }}
              gap="lg"
            >
              <Box
                style={{
                  position: "absolute",
                  top: -26,
                  left: 24,
                  right: 24,
                  height: 64,
                  borderBottomLeftRadius: 80,
                  borderBottomRightRadius: 80,
                  backgroundColor: theme.colors.background,
                }}
              />
              <Box gap="sm">
                <Text variant="label" style={{ color: theme.colors.secondary }}>
                  Nossa missao
                </Text>
                <Text variant="display" style={{ color: theme.colors.buttonText }}>
                  Transformar o futuro atraves do brincar, do cuidar e do aprender.
                </Text>
                <Text style={{ color: "rgba(255,255,255,0.86)" }}>
                  {info.pedagogicalApproach}
                </Text>
              </Box>

              <Box
                backgroundColor="surface"
                radius="xl"
                style={{ padding: theme.spacing.lg }}
                gap="sm"
              >
                <Text variant="headline">Sobre a escola</Text>
                <Text color="mutedText">{info.notes}</Text>
              </Box>
            </Box>

            <Card>
              <SectionHeader
                eyebrow="Dia a dia"
                title="Acompanhe nossa presenca"
                description="Espacos pensados para aproximar familias, escola e rotina institucional."
              />
              <View style={{ flexDirection: "row", justifyContent: "center", gap: theme.spacing.lg }}>
                <SocialTile icon="camera" label="Galeria" />
                <SocialTile icon="play-circle" label="Videos" />
                <SocialTile icon="people" label="Comunidade" />
              </View>
              <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                <PhotoPlaceholder
                  title="Vivencias"
                  subtitle="Rotina afetiva e investigativa."
                  height={156}
                />
              </View>
            </Card>

            <Card>
              <SectionHeader
                eyebrow="Localizacao"
                title="Onde estamos"
                description="Informacoes praticas para o encontro com a escola."
              />
              <Box gap="sm">
                <Text>{info.address}</Text>
                <Box
                  backgroundColor="background"
                  radius="xl"
                  borderColor="border"
                  borderWidth={1}
                  style={{ padding: theme.spacing.lg }}
                  gap="xs"
                >
                  <Text variant="label" color="secondary">
                    Horario de funcionamento
                  </Text>
                  <Text>{info.officeHours}</Text>
                </Box>
                <Box
                  backgroundColor="surface"
                  radius="xl"
                  style={{
                    minHeight: 180,
                    overflow: "hidden",
                    justifyContent: "flex-end",
                    padding: theme.spacing.lg,
                    backgroundColor: theme.colors.surface,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                  }}
                >
                  <Box
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(99,68,143,0.06)",
                    }}
                  />
                  <Box
                    style={{
                      position: "absolute",
                      top: 24,
                      left: 28,
                      width: 120,
                      height: 120,
                      borderRadius: 999,
                      backgroundColor: "rgba(111,247,246,0.18)",
                    }}
                  />
                  <Box
                    style={{
                      position: "absolute",
                      bottom: 16,
                      right: 24,
                      width: 140,
                      height: 140,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,224,135,0.2)",
                    }}
                  />
                  <Box
                    backgroundColor="primary"
                    radius="pill"
                    style={{
                      width: 52,
                      height: 52,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Ionicons
                      name="location"
                      size={26}
                      color={theme.colors.buttonText}
                    />
                  </Box>
                </Box>
              </Box>
            </Card>
          </>
        ) : (
          <EmptyState
            title="Nenhuma informacao disponivel"
            description="A central da escola exibira os dados institucionais quando estiverem configurados."
          />
        )}
      </ScrollView>
    </Screen>
  );
}
