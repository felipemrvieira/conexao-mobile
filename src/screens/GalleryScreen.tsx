import { useState } from "react";
import { ScrollView } from "react-native";
import {
  Box,
  Button,
  Card,
  EmptyState,
  ErrorState,
  InfoRow,
  LoadingState,
  Screen,
  SectionHeader,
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
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "Familias da turma" | "Comunidade escolar">("all");
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const filteredItems =
    visibilityFilter === "all"
      ? items
      : items.filter((item) => item.visibility === visibilityFilter);
  const selectedAlbum =
    filteredItems.find((item) => item.id === selectedAlbumId) ?? filteredItems[0];

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.lg,
        }}
      >
        <Card
          style={{
            backgroundColor: theme.colors.secondary,
            borderColor: theme.colors.secondary,
          }}
        >
          <SectionHeader
            eyebrow="Registros visuais"
            title="Galeria"
            description="Base inicial para albuns, momentos da turma e publicacoes visuais da escola."
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.sm }}
          >
            <Button
              title="Todos"
              variant={visibilityFilter === "all" ? "secondary" : "ghost"}
              onPress={() => setVisibilityFilter("all")}
            />
            <Button
              title="Turma"
              variant={visibilityFilter === "Familias da turma" ? "secondary" : "ghost"}
              onPress={() => setVisibilityFilter("Familias da turma")}
            />
            <Button
              title="Comunidade"
              variant={visibilityFilter === "Comunidade escolar" ? "secondary" : "ghost"}
              onPress={() => setVisibilityFilter("Comunidade escolar")}
            />
          </ScrollView>
          <Box style={{ flexDirection: "row", gap: theme.spacing.sm }}>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Albuns
              </Text>
              <Text variant="headline">{loading ? "..." : filteredItems.length}</Text>
            </Box>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Itens
              </Text>
              <Text variant="headline">
                {loading
                  ? "..."
                  : filteredItems.reduce((total, item) => total + item.itemCount, 0)}
              </Text>
            </Box>
          </Box>
        </Card>

        {loading ? (
          <LoadingState message="Carregando galeria..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="Nenhum album neste filtro"
            description="Ajuste a visibilidade para explorar outros registros publicados."
          />
        ) : (
          <>
            <Card>
              <SectionHeader
                eyebrow="Em destaque"
                title={selectedAlbum.title}
                description={selectedAlbum.coverHighlight}
              />
              <InfoRow label="Itens" value={`${selectedAlbum.itemCount} registros`} />
              <InfoRow label="Turma" value={selectedAlbum.classroom} />
              <InfoRow label="Visibilidade" value={selectedAlbum.visibility} />
              <InfoRow
                label="Atualizado em"
                value={formatDate(selectedAlbum.publishedAt)}
              />
            </Card>

            <SectionHeader
              eyebrow="Biblioteca"
              title="Linha de albuns"
              description="Base pronta para evoluir com capas, filtros e navegacao por turma."
            />

            {filteredItems.map((item) => (
              <Card
                key={item.id}
                onPress={() => setSelectedAlbumId(item.id)}
                active={selectedAlbum.id === item.id}
              >
                <Text variant="headline">{item.title}</Text>
                <Text color="mutedText">{item.coverHighlight}</Text>
                <InfoRow label="Itens publicados" value={`${item.itemCount}`} />
                <InfoRow label="Turma" value={item.classroom} />
                <InfoRow label="Visibilidade" value={item.visibility} />
                <InfoRow
                  label="Ultima atualizacao"
                  value={formatDate(item.publishedAt)}
                />
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
