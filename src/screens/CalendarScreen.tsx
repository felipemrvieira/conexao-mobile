import Ionicons from "@expo/vector-icons/Ionicons";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import {
  Box,
  Button,
  Card,
  EditorialPoster,
  EmptyState,
  ErrorState,
  IconDetailRow,
  LoadingState,
  Screen,
  SectionHeader,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import { getCalendarEvents } from "../services/calendar.service";

function formatStatus(value: "scheduled" | "confirmed") {
  return value === "confirmed" ? "Confirmado" : "Agendado";
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatMonthLabel(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
}

function formatDayChip(value: string) {
  const date = new Date(value);

  return {
    weekday: date
      .toLocaleDateString("pt-BR", { weekday: "short" })
      .replace(".", "")
      .toUpperCase(),
    day: date.toLocaleDateString("pt-BR", { day: "2-digit" }),
  };
}

function getCategoryVisual(category: string) {
  const normalized = category.toLowerCase();

  if (normalized.includes("mus") || normalized.includes("arte")) {
    return {
      icon: "musical-notes" as const,
      background: "#6ff7f6",
      color: "#007070",
    };
  }

  if (normalized.includes("famil")) {
    return {
      icon: "people" as const,
      background: "#ffdad6",
      color: "#93000a",
    };
  }

  if (normalized.includes("exper") || normalized.includes("turma")) {
    return {
      icon: "leaf" as const,
      background: "#ffe087",
      color: "#574500",
    };
  }

  return {
    icon: "calendar" as const,
    background: "#eddcff",
    color: "#563781",
  };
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

  const dayChips = useMemo(
    () =>
      filteredItems.map((item) => ({
        id: item.id,
        ...formatDayChip(item.date),
      })),
    [filteredItems],
  );

  return (
    <Screen padded={false}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing["3xl"],
          gap: theme.spacing.xl,
        }}
      >
        <Box className="gap-3">
          <SectionHeader
            eyebrow="Planejamento escolar"
            title={loading || !selectedEvent ? "Agenda" : formatMonthLabel(selectedEvent.date)}
            description="Eventos, vivencias e encontros organizados em uma leitura mais calorosa para as familias."
          />

          <View className="flex-row items-center justify-between gap-3">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: theme.spacing.sm }}
            >
              <Button
                title="Todos"
                variant={statusFilter === "all" ? "primary" : "ghost"}
                onPress={() => setStatusFilter("all")}
              />
              <Button
                title="Confirmados"
                variant={statusFilter === "confirmed" ? "primary" : "ghost"}
                onPress={() => setStatusFilter("confirmed")}
              />
              <Button
                title="Agendados"
                variant={statusFilter === "scheduled" ? "primary" : "ghost"}
                onPress={() => setStatusFilter("scheduled")}
              />
            </ScrollView>

            <View className="flex-row gap-2">
              {["chevron-back", "chevron-forward"].map((icon) => (
                <Box
                  key={icon}
                  className="h-10 w-10 items-center justify-center"
                  radius="pill"
                  style={{
                    backgroundColor: theme.colors.background,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                  }}
                >
                  <Ionicons
                    name={icon as "chevron-back" | "chevron-forward"}
                    size={18}
                    color={theme.colors.primary}
                  />
                </Box>
              ))}
            </View>
          </View>

          {!loading && filteredItems.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: theme.spacing.sm }}
            >
              {dayChips.map((chip) => {
                const active = selectedEvent?.id === chip.id;

                return (
                  <Pressable
                    key={chip.id}
                    onPress={() => setSelectedEventId(chip.id)}
                  >
                    {({ pressed }) => (
                      <View
                        className="items-center justify-center"
                        style={{
                          width: 64,
                          height: 96,
                          borderRadius: 24,
                          justifyContent: "center",
                          alignItems: "center",
                          gap: theme.spacing.xs,
                          backgroundColor: active
                            ? theme.colors.primary
                            : theme.colors.background,
                          borderWidth: active ? 0 : 1,
                          borderColor: active ? "transparent" : "#6ff7f6",
                          opacity: pressed ? 0.85 : 1,
                          transform: [{ scale: active ? 1.04 : 1 }],
                        }}
                      >
                        <Text
                          variant="label"
                          color={active ? "text" : "mutedText"}
                        >
                          {chip.weekday}
                        </Text>
                        <Text
                          variant="headline"
                          color={active ? "text" : "text"}
                        >
                          {chip.day}
                        </Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
          ) : null}
        </Box>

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
            <Card
              className="overflow-hidden"
              style={{
                borderRadius: 32,
                padding: 0,
              }}
            >
              <EditorialPoster
                minHeight={192}
                backgroundColor="#eddcff"
                badgeLabel={selectedEvent.category}
                badgeBackgroundColor={theme.colors.secondary}
                badgeTextColor={theme.colors.buttonText}
                topRightBlobColor="rgba(111,247,246,0.24)"
                bottomLeftBlobColor="rgba(255,255,255,0.28)"
                footer={(
                  <View className="flex-row items-end justify-between gap-3">
                    <View
                      className="items-center justify-center"
                      style={{
                        width: 88,
                        height: 88,
                        borderRadius: 28,
                        backgroundColor: theme.colors.background,
                        ...theme.shadows.card,
                      }}
                    >
                      <Ionicons
                        name={getCategoryVisual(selectedEvent.category).icon}
                        size={38}
                        color={theme.colors.primary}
                      />
                    </View>

                    <Box
                      radius="lg"
                      className="items-center"
                      style={{
                        backgroundColor: theme.colors.background,
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.sm,
                      }}
                    >
                      <Text variant="headline">{formatTime(selectedEvent.date)}</Text>
                      <Text variant="label" color="mutedText">
                        {formatStatus(selectedEvent.status)}
                      </Text>
                    </Box>
                  </View>
                )}
              />

              <View className="gap-3" style={{ padding: theme.spacing.xl }}>
                <Text variant="headline">{selectedEvent.title}</Text>
                <Text color="mutedText">
                  Encontro em destaque para acompanhamento rapido das familias e organizacao do dia escolar.
                </Text>

                <View className="gap-2">
                  <IconDetailRow
                    icon="location"
                    label="Local"
                    value={selectedEvent.location}
                  />
                  <IconDetailRow
                    icon="people"
                    label="Publico"
                    value={selectedEvent.audience}
                  />
                  <IconDetailRow
                    icon="sparkles"
                    label="Responsavel"
                    value={selectedEvent.host}
                  />
                </View>

                <Button title="Confirmar presenca" variant="primary" />
              </View>
            </Card>

            <Box gap="md">
              <View className="flex-row items-center justify-between gap-3">
                <SectionHeader
                  eyebrow="Agenda do dia"
                  title="Eventos planejados"
                  description="Selecione um item para atualizar o destaque e navegar pela rotina do calendario."
                />
                <Button title="Ver todos" variant="ghost" />
              </View>

              {filteredItems.map((item) => {
                const active = selectedEvent.id === item.id;
                const visual = getCategoryVisual(item.category);

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setSelectedEventId(item.id)}
                  >
                    {({ pressed }) => (
                      <Card
                        active={active}
                        className="flex-row items-center gap-4"
                        style={{
                          padding: theme.spacing.lg,
                          borderRadius: 28,
                          opacity: pressed ? 0.9 : 1,
                        }}
                      >
                        <Box
                          radius="lg"
                          className="h-16 w-16 items-center justify-center"
                          style={{
                            backgroundColor: visual.background,
                          }}
                        >
                          <Ionicons
                            name={visual.icon}
                            size={26}
                            color={visual.color}
                          />
                        </Box>

                        <View className="flex-1" style={{ gap: 2 }}>
                          <Text variant="headline">{item.title}</Text>
                          <Text variant="label" color="mutedText">
                            {item.location}
                          </Text>
                          <Text color="mutedText">{item.category}</Text>
                        </View>

                        <View className="items-end" style={{ gap: 4 }}>
                          <Text variant="headline" color="primary">
                            {formatTime(item.date)}
                          </Text>
                          <Text variant="label" color={active ? "primary" : "mutedText"}>
                            {formatStatus(item.status)}
                          </Text>
                        </View>
                      </Card>
                    )}
                  </Pressable>
                );
              })}
            </Box>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
