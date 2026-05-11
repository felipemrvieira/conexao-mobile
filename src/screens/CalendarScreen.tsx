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
import { getCalendarEvents } from "../services/calendar.service";

function formatDate(value: string) {
  return new Date(value).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function CalendarScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getCalendarEvents,
    initialData: [],
    errorMessage: "Nao foi possivel carregar a agenda no momento.",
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
          <Text variant="display">Agenda</Text>
          <Text color="mutedText">
            Proximos eventos e momentos compartilhados com as familias.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando eventos..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Nenhum evento futuro"
            description="Os proximos compromissos da escola aparecerao aqui."
          />
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <Text variant="label" color="secondary">
                {item.category}
              </Text>
              <Text variant="headline">{item.title}</Text>
              <Text color="mutedText">{formatDate(item.date)}</Text>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}
