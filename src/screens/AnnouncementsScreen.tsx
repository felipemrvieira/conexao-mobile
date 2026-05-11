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
import { getAnnouncements } from "../services/announcements.service";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatPriority(value: "high" | "medium" | "low") {
  if (value === "high") {
    return "Alta";
  }

  if (value === "medium") {
    return "Media";
  }

  return "Baixa";
}

export function AnnouncementsScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getAnnouncements,
    initialData: [],
    errorMessage: "Nao foi possivel carregar os comunicados no momento.",
  });
  const [categoryFilter, setCategoryFilter] = useState<"all" | "Institucional" | "Pedagogico" | "Evento">("all");
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<string | null>(null);
  const filteredItems =
    categoryFilter === "all"
      ? items
      : items.filter((item) => item.category === categoryFilter);
  const selectedAnnouncement =
    filteredItems.find((item) => item.id === selectedAnnouncementId) ?? filteredItems[0];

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
            backgroundColor: theme.colors.primary,
            borderColor: theme.colors.primary,
          }}
        >
          <SectionHeader
            eyebrow="Comunicacao"
            title="Comunicados"
            description="Fluxo institucional de avisos para familias, eventos e recados da escola."
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.sm }}
          >
            <Button
              title="Todos"
              variant={categoryFilter === "all" ? "primary" : "ghost"}
              onPress={() => setCategoryFilter("all")}
            />
            <Button
              title="Institucional"
              variant={categoryFilter === "Institucional" ? "primary" : "ghost"}
              onPress={() => setCategoryFilter("Institucional")}
            />
            <Button
              title="Pedagogico"
              variant={categoryFilter === "Pedagogico" ? "primary" : "ghost"}
              onPress={() => setCategoryFilter("Pedagogico")}
            />
            <Button
              title="Eventos"
              variant={categoryFilter === "Evento" ? "primary" : "ghost"}
              onPress={() => setCategoryFilter("Evento")}
            />
          </ScrollView>
          <Box
            style={{ flexDirection: "row", gap: theme.spacing.sm }}
          >
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Publicados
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
                Mais recente
              </Text>
              <Text variant="headline">
                {loading || !selectedAnnouncement ? "--" : formatDate(selectedAnnouncement.publishedAt)}
              </Text>
            </Box>
          </Box>
        </Card>

        {loading ? (
          <LoadingState message="Carregando comunicados..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="Nenhum comunicado neste filtro"
            description="Altere a categoria para visualizar outros avisos da escola."
          />
        ) : (
          <>
            <Card>
              <SectionHeader
                eyebrow="Destaque"
                title={selectedAnnouncement.title}
                description={selectedAnnouncement.summary}
              />
              <InfoRow label="Categoria" value={selectedAnnouncement.category} />
              <InfoRow label="Publico" value={selectedAnnouncement.audience} />
              <InfoRow
                label="Publicado em"
                value={formatDate(selectedAnnouncement.publishedAt)}
              />
              <InfoRow label="Prioridade" value={formatPriority(selectedAnnouncement.priority)} />
              <InfoRow label="Origem" value={selectedAnnouncement.author} />
              {selectedAnnouncement.ctaLabel ? (
                <InfoRow label="Acao sugerida" value={selectedAnnouncement.ctaLabel} />
              ) : null}
              <Text color="mutedText">
                Toque em um item da linha abaixo para trocar o comunicado em destaque.
              </Text>
            </Card>

            <SectionHeader
              eyebrow="Historico"
              title="Linha de comunicados"
              description="Lista simples para evoluir depois para filtros, leitura e categorias."
            />

            {filteredItems.map((item, index) => (
              <Card
                key={item.id}
                onPress={() => setSelectedAnnouncementId(item.id)}
                active={selectedAnnouncement.id === item.id}
              >
                <InfoRow
                  label={index === 0 ? "Comunicado atual" : "Publicado em"}
                  value={formatDate(item.publishedAt)}
                />
                <Text variant="label" color="secondary">
                  {item.category}
                </Text>
                <Text variant="headline">{item.title}</Text>
                <Text color="mutedText">{item.summary}</Text>
                <Box gap="xs">
                  <InfoRow label="Publico" value={item.audience} />
                  <InfoRow label="Prioridade" value={formatPriority(item.priority)} />
                  <InfoRow label="Responsavel" value={item.author} />
                </Box>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
