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
import { getDailyReports } from "../services/dailyReports.service";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function DailyReportsScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getDailyReports,
    initialData: [],
    errorMessage: "Nao foi possivel carregar a rotina diaria no momento.",
  });
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"all" | "recent">("all");
  const visibleItems = viewMode === "recent" ? items.slice(0, 1) : items;
  const selectedReport =
    visibleItems.find((item) => item.id === selectedReportId) ?? visibleItems[0];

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
            eyebrow="Acompanhamento"
            title="Rotina diaria"
            description="Sintese inicial de alimentacao, descanso, humor e destaque pedagogico da crianca."
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.sm }}
          >
            <Button
              title="Todos os registros"
              variant={viewMode === "all" ? "primary" : "ghost"}
              onPress={() => setViewMode("all")}
            />
            <Button
              title="Ultimo registro"
              variant={viewMode === "recent" ? "primary" : "ghost"}
              onPress={() => setViewMode("recent")}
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
                Registros
              </Text>
              <Text variant="headline">{loading ? "..." : visibleItems.length}</Text>
            </Box>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Ultima data
              </Text>
              <Text variant="headline">
                {loading || !selectedReport ? "--" : formatDate(selectedReport.date)}
              </Text>
            </Box>
          </Box>
        </Card>

        {loading ? (
          <LoadingState message="Carregando rotina diaria..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : visibleItems.length === 0 ? (
          <EmptyState
            title="Nenhum registro disponivel"
            description="Mude a visualizacao para acessar outros registros da rotina diaria."
          />
        ) : (
          <>
            <Card>
              <SectionHeader
                eyebrow="Em destaque"
                title={selectedReport.studentName}
                description={selectedReport.highlight}
              />
              <InfoRow label="Data" value={formatDate(selectedReport.date)} />
              <InfoRow label="Entrada" value={selectedReport.arrivalTime} />
              <InfoRow label="Saida" value={selectedReport.departureTime} />
              <InfoRow label="Humor" value={selectedReport.mood} />
              <InfoRow label="Descanso" value={selectedReport.napDuration} />
            </Card>

            <SectionHeader
              eyebrow="Historico"
              title="Linha de registros"
              description="Base pronta para evoluir depois para timeline, filtros e multiplas criancas."
            />

            {visibleItems.map((item) => (
              <Card
                key={item.id}
                onPress={() => setSelectedReportId(item.id)}
                active={selectedReport.id === item.id}
              >
                <Text variant="headline">{item.studentName}</Text>
                <InfoRow label="Data" value={formatDate(item.date)} />
                <Box
                  padding="md"
                  radius="lg"
                  backgroundColor="background"
                  borderColor="border"
                  borderWidth={1}
                  gap="sm"
                >
                  <Text variant="label" color="secondary">
                    Destaque do dia
                  </Text>
                  <Text color="mutedText">{item.highlight}</Text>
                </Box>
                <Box gap="xs">
                  <InfoRow label="Alimentacao" value={item.meals} />
                  <InfoRow label="Status da alimentacao" value={item.mealStatus} />
                  <InfoRow label="Descanso" value={item.nap} />
                  <InfoRow label="Duracao do descanso" value={item.napDuration} />
                  <InfoRow label="Humor" value={item.mood} />
                  <InfoRow label="Entrada" value={item.arrivalTime} />
                  <InfoRow label="Saida" value={item.departureTime} />
                </Box>
                <Box
                  padding="md"
                  radius="lg"
                  backgroundColor="background"
                  borderColor="border"
                  borderWidth={1}
                  gap="sm"
                >
                  <Text variant="label" color="secondary">
                    Nota pedagogica
                  </Text>
                  <Text color="mutedText">{item.pedagogicalNote}</Text>
                </Box>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
