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
import { getPedagogicalActivities } from "../services/pedagogicalActivities.service";

export function PedagogicalActivitiesScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getPedagogicalActivities,
    initialData: [],
    errorMessage: "Nao foi possivel carregar as atividades pedagogicas.",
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
          <Text variant="display">Atividades pedagogicas</Text>
          <Text color="mutedText">
            Estrutura inicial para acompanhar propostas, objetivos e turmas.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando atividades pedagogicas..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Nenhuma atividade disponivel"
            description="As atividades planejadas aparecerao aqui quando estiverem disponiveis."
          />
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <Text variant="label" color="secondary">
                {item.classroom}
              </Text>
              <Text variant="headline">{item.title}</Text>
              <Text color="mutedText">Objetivo: {item.objective}</Text>
              <Text color="mutedText">Data prevista: {item.scheduledFor}</Text>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}
