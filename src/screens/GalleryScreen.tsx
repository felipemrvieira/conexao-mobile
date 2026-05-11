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
import { getGalleryAlbums } from "../services/gallery.service";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function GalleryScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getGalleryAlbums,
    initialData: [],
    errorMessage: "Nao foi possivel carregar a galeria no momento.",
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
            onRetry={() => void reload()}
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
