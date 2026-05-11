import { useEffect, useState } from "react";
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
import { getDailyReports } from "../services/dailyReports.service";
import type { DailyReport } from "../types/models";

export function DailyReportsScreen() {
  const theme = useTheme();
  const [items, setItems] = useState<DailyReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const reports = await getDailyReports();
      setItems(reports);
    } catch {
      setError("Nao foi possivel carregar a rotina diaria no momento.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;

    async function loadScreen() {
      setLoading(true);
      setError(null);

      try {
        const reports = await getDailyReports();

        if (isMounted) {
          setItems(reports);
        }
      } catch {
        if (isMounted) {
          setError("Nao foi possivel carregar a rotina diaria no momento.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadScreen();

    return () => {
      isMounted = false;
    };
  }, []);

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
            onRetry={() => void load()}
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
