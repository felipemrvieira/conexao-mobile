import { ScrollView } from "react-native";
import { currentTenant } from "../config/tenant/currentTenant";
import {
  Box,
  Card,
  EmptyState,
  ErrorState,
  InfoRow,
  LoadingState,
  Screen,
  SectionHeader,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import { getSchoolInfo } from "../services/schoolInfo.service";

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
          gap: theme.spacing.lg,
        }}
      >
        <Card
          style={{
            backgroundColor: theme.colors.secondary,
            borderColor: theme.colors.secondary,
          }}
        >
          <SectionHeader
            eyebrow="Institucional"
            title="Central da escola"
            description={`Informacoes basicas, contatos e funcionamento de ${currentTenant.schoolName}.`}
          />
          <Box style={{ flexDirection: "row", gap: theme.spacing.sm }}>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Tenant
              </Text>
              <Text variant="headline">{currentTenant.id}</Text>
            </Box>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Horario
              </Text>
              <Text variant="headline">
                {loading || !info ? "--" : "Ativo"}
              </Text>
            </Box>
          </Box>
        </Card>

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
            <Card>
              <SectionHeader
                eyebrow="Contato principal"
                title={currentTenant.schoolName}
                description={info.notes}
              />
              <InfoRow label="Coordenacao" value={info.coordinatorName} />
              <InfoRow label="Endereco" value={info.address} />
              <InfoRow label="Telefone" value={info.contactPhone} />
              <InfoRow label="WhatsApp" value={info.whatsApp} />
              <InfoRow label="E-mail" value={info.contactEmail} />
              <InfoRow label="Instagram" value={info.instagram} />
              <InfoRow label="Horario" value={info.officeHours} />
            </Card>

            <Card>
              <SectionHeader
                eyebrow="Orientacao"
                title="Diretriz pedagogica"
                description={info.pedagogicalApproach}
              />
              <Text color="mutedText">
                A estrutura atual valida o papel da `Central da escola` como hub institucional dentro do app white-label.
              </Text>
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
