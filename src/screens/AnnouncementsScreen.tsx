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
import { getAnnouncements } from "../services/announcements.service";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function AnnouncementsScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getAnnouncements,
    initialData: [],
    errorMessage: "Nao foi possivel carregar os comunicados no momento.",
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
          <Text variant="display">Comunicados</Text>
          <Text color="mutedText">
            Estrutura inicial do modulo de comunicacao com familias.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando comunicados..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Nenhum comunicado"
            description="Quando a escola publicar novos avisos, eles aparecerao aqui."
          />
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <Text variant="label" color="secondary">
                Publicado em {formatDate(item.publishedAt)}
              </Text>
              <Text variant="headline">{item.title}</Text>
              <Text color="mutedText">{item.summary}</Text>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}
