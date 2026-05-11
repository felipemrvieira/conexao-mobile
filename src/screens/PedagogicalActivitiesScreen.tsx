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
import { getPedagogicalActivities } from "../services/pedagogicalActivities.service";
import type { PedagogicalActivity } from "../types/models";

export function PedagogicalActivitiesScreen() {
  const theme = useTheme();
  const [items, setItems] = useState<PedagogicalActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const activities = await getPedagogicalActivities();
      setItems(activities);
    } catch {
      setError("Nao foi possivel carregar as atividades pedagogicas.");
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
        const activities = await getPedagogicalActivities();

        if (isMounted) {
          setItems(activities);
        }
      } catch {
        if (isMounted) {
          setError("Nao foi possivel carregar as atividades pedagogicas.");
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
            onRetry={() => void load()}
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
