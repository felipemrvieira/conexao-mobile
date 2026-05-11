import { ScrollView } from "react-native";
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
import { getDailyReports } from "../services/dailyReports.service";

export function DailyReportsScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getDailyReports,
    initialData: [],
    errorMessage: "Nao foi possivel carregar a rotina diaria no momento.",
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
          <Text variant="display">Rotina diaria</Text>
          <Text color="mutedText">
            Registro simplificado da vivencia da crianca ao longo do dia.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando rotina diaria..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Nenhum registro disponivel"
            description="Os registros da rotina diaria aparecerao aqui quando estiverem disponiveis."
          />
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <Text variant="headline">{item.studentName}</Text>
              <Text color="mutedText">{item.date}</Text>
              <Box gap="xs">
                <Text color="mutedText">Destaque: {item.highlight}</Text>
                <Text color="mutedText">Alimentacao: {item.meals}</Text>
                <Text color="mutedText">Descanso: {item.nap}</Text>
                <Text color="mutedText">Humor: {item.mood}</Text>
              </Box>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}
