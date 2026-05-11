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
import { getGalleryAlbums } from "../services/gallery.service";
import type { GalleryAlbum } from "../types/models";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function GalleryScreen() {
  const theme = useTheme();
  const [items, setItems] = useState<GalleryAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const albums = await getGalleryAlbums();
      setItems(albums);
    } catch {
      setError("Nao foi possivel carregar a galeria no momento.");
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
        const albums = await getGalleryAlbums();

        if (isMounted) {
          setItems(albums);
        }
      } catch {
        if (isMounted) {
          setError("Nao foi possivel carregar a galeria no momento.");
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
          <Text variant="display">Galeria</Text>
          <Text color="mutedText">
            Base inicial para publicacao de registros visuais da escola.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando galeria..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void load()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Galeria vazia"
            description="Novos albuns serao exibidos aqui conforme a escola publicar registros."
          />
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <Text variant="headline">{item.title}</Text>
              <Text color="mutedText">{item.itemCount} itens publicados</Text>
              <Text color="mutedText">
                Ultima atualizacao em {formatDate(item.publishedAt)}
              </Text>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}
