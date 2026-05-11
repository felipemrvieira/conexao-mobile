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

function formatStatus(value: "scheduled" | "confirmed") {
  return value === "confirmed" ? "Confirmado" : "Agendado";
}

export function CalendarScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getCalendarEvents,
    initialData: [],
    errorMessage: "Nao foi possivel carregar a agenda no momento.",
  });
  const [statusFilter, setStatusFilter] = useState<"all" | "confirmed" | "scheduled">("all");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const filteredItems =
    statusFilter === "all"
      ? items
      : items.filter((item) => item.status === statusFilter);
  const selectedEvent =
    filteredItems.find((item) => item.id === selectedEventId) ?? filteredItems[0];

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
            eyebrow="Agenda"
            title="Proximos eventos"
            description="Visao inicial de compromissos, encontros e marcos do calendario escolar."
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.sm }}
          >
            <Button
              title="Todos"
              variant={statusFilter === "all" ? "secondary" : "ghost"}
              onPress={() => setStatusFilter("all")}
            />
            <Button
              title="Confirmados"
              variant={statusFilter === "confirmed" ? "secondary" : "ghost"}
              onPress={() => setStatusFilter("confirmed")}
            />
            <Button
              title="Agendados"
              variant={statusFilter === "scheduled" ? "secondary" : "ghost"}
              onPress={() => setStatusFilter("scheduled")}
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
                Eventos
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
                Proximo horario
              </Text>
              <Text variant="headline">
                {loading || !selectedEvent ? "--" : formatDate(selectedEvent.date)}
              </Text>
            </Box>
          </Box>
        </Card>

        {loading ? (
          <LoadingState message="Carregando eventos..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="Nenhum evento neste filtro"
            description="Ajuste o status para visualizar outros eventos da agenda escolar."
          />
        ) : (
          <>
            <Card>
              <SectionHeader
                eyebrow="Em destaque"
                title={selectedEvent.title}
                description="Evento principal destacado para acompanhamento rapido das familias."
              />
              <InfoRow label="Categoria" value={selectedEvent.category} />
              <InfoRow label="Data" value={formatDate(selectedEvent.date)} />
              <InfoRow label="Local" value={selectedEvent.location} />
              <InfoRow label="Publico" value={selectedEvent.audience} />
              <InfoRow label="Responsavel" value={selectedEvent.host} />
              <InfoRow label="Status" value={formatStatus(selectedEvent.status)} />
            </Card>

            <SectionHeader
              eyebrow="Calendario"
              title="Linha de eventos"
              description="Base pronta para ganhar filtros, segmentos e agrupamento futuro."
            />

            {filteredItems.map((item) => (
              <Card
                key={item.id}
                onPress={() => setSelectedEventId(item.id)}
                active={selectedEvent.id === item.id}
              >
                <Text variant="label" color="secondary">
                  {item.category}
                </Text>
                <Text variant="headline">{item.title}</Text>
                <InfoRow label="Quando" value={formatDate(item.date)} />
                <InfoRow label="Onde" value={item.location} />
                <InfoRow label="Para quem" value={item.audience} />
                <InfoRow label="Status" value={formatStatus(item.status)} />
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
