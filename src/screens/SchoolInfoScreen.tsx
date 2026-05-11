import { ScrollView } from "react-native";
import { currentTenant } from "../config/tenant/currentTenant";
import {
  Box,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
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
        <Box gap="xs">
          <Text variant="display">Central da escola</Text>
          <Text color="mutedText">
            Informacoes institucionais basicas de {currentTenant.schoolName}.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando informacoes da escola..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : info ? (
          <Card>
            <Text variant="headline">{currentTenant.schoolName}</Text>
            <Box gap="xs">
              <Text color="mutedText">Endereco: {info.address}</Text>
              <Text color="mutedText">Telefone: {info.contactPhone}</Text>
              <Text color="mutedText">E-mail: {info.contactEmail}</Text>
              <Text color="mutedText">Horario: {info.officeHours}</Text>
              <Text color="mutedText">{info.notes}</Text>
            </Box>
          </Card>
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
