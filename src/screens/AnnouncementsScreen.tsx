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
import { getAnnouncements } from "../services/announcements.service";
import type { Announcement } from "../types/models";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function AnnouncementsScreen() {
  const theme = useTheme();
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const announcements = await getAnnouncements();
      setItems(announcements);
    } catch {
      setError("Nao foi possivel carregar os comunicados no momento.");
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
        const announcements = await getAnnouncements();

        if (isMounted) {
          setItems(announcements);
        }
      } catch {
        if (isMounted) {
          setError("Nao foi possivel carregar os comunicados no momento.");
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
            onRetry={() => void load()}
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
