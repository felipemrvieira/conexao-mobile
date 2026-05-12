import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import {
  Box,
  Button,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import { getAnnouncements } from "../services/announcements.service";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function formatPriority(value: "high" | "medium" | "low") {
  if (value === "high") return "Urgente";
  if (value === "medium") return "Importante";
  return "Rotina";
}

function getCategoryTone(category: string) {
  if (category === "Pedagogico") {
    return { background: "#6ff7f6", color: "#007070" };
  }

  if (category === "Evento") {
    return { background: "#ffe087", color: "#574500" };
  }

  return { background: "#e7e0e8", color: "#4a4550" };
}

function getPriorityTone(priority: "high" | "medium" | "low") {
  if (priority === "high") {
    return {
      background: "#ffdad6",
      color: "#93000a",
      icon: "alert-circle" as const,
    };
  }

  if (priority === "medium") {
    return {
      background: "#ffe087",
      color: "#574500",
      icon: "bookmark" as const,
    };
  }

  return {
    background: "#eddcff",
    color: "#563781",
    icon: "notifications" as const,
  };
}

export function AnnouncementsScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getAnnouncements,
    initialData: [],
    errorMessage: "Nao foi possivel carregar os comunicados no momento.",
  });
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "Institucional" | "Pedagogico" | "Evento"
  >("all");
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<string | null>(
    null,
  );

  const filteredItems =
    categoryFilter === "all"
      ? items
      : items.filter((item) => item.category === categoryFilter);

  const selectedAnnouncement =
    filteredItems.find((item) => item.id === selectedAnnouncementId) ??
    filteredItems[0];

  const regularItems = filteredItems.filter(
    (item) => item.id !== selectedAnnouncement?.id,
  );

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing["3xl"],
          gap: theme.spacing.xl,
        }}
      >
        <View className="gap-2">
          <Text variant="headline">Avisos e comunicados</Text>
          <Text color="mutedText">
            Acompanhe as ultimas atualizacoes da escola e os recados da rotina.
          </Text>
        </View>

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
            title="Pedagogico"
            variant={categoryFilter === "Pedagogico" ? "primary" : "ghost"}
            onPress={() => setCategoryFilter("Pedagogico")}
          />
          <Button
            title="Administrativo"
            variant={categoryFilter === "Institucional" ? "primary" : "ghost"}
            onPress={() => setCategoryFilter("Institucional")}
          />
          <Button
            title="Eventos"
            variant={categoryFilter === "Evento" ? "primary" : "ghost"}
            onPress={() => setCategoryFilter("Evento")}
          />
        </ScrollView>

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
          <View className="gap-6">
            <Card
              style={{
                borderRadius: 24,
                padding: theme.spacing.xl,
                gap: theme.spacing.lg,
                borderColor:
                  selectedAnnouncement.priority === "high"
                    ? "#ffdad6"
                    : theme.colors.border,
              }}
            >
              <View className="flex-row items-center justify-between">
                <Box
                  radius="pill"
                  style={{
                    backgroundColor: getPriorityTone(selectedAnnouncement.priority)
                      .background,
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.xs,
                  }}
                >
                  <View className="flex-row items-center gap-2">
                    <Ionicons
                      name={getPriorityTone(selectedAnnouncement.priority).icon}
                      size={16}
                      color={getPriorityTone(selectedAnnouncement.priority).color}
                    />
                    <Text
                      variant="label"
                      style={{
                        color: getPriorityTone(selectedAnnouncement.priority).color,
                      }}
                    >
                      {formatPriority(selectedAnnouncement.priority)}
                    </Text>
                  </View>
                </Box>

                <Text variant="label" color="mutedText">
                  {formatDate(selectedAnnouncement.publishedAt)}
                </Text>
              </View>

              <View className="gap-3">
                <Text variant="headline">{selectedAnnouncement.title}</Text>
                <Text color="mutedText">{selectedAnnouncement.summary}</Text>
              </View>

              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <View
                    className="h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#eddcff" }}
                  >
                    <Ionicons
                      name="people"
                      size={18}
                      color={theme.colors.primary}
                    />
                  </View>
                  <View>
                    <Text variant="label">{selectedAnnouncement.author}</Text>
                    <Text variant="label" color="mutedText">
                      {selectedAnnouncement.audience}
                    </Text>
                  </View>
                </View>

                <Button title="Ler completo" variant="primary" />
              </View>
            </Card>

            <View className="gap-4">
              {regularItems.map((item) => {
                const tone = getCategoryTone(item.category);
                const active = item.id === selectedAnnouncement.id;

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setSelectedAnnouncementId(item.id)}
                  >
                    {({ pressed }) => (
                      <Card
                        active={active}
                        style={{
                          borderRadius: 24,
                          padding: theme.spacing.xl,
                          gap: theme.spacing.lg,
                          opacity: pressed ? 0.9 : 1,
                        }}
                      >
                        <View className="flex-row items-center justify-between">
                          <Box
                            radius="pill"
                            style={{
                              backgroundColor: tone.background,
                              paddingHorizontal: theme.spacing.md,
                              paddingVertical: theme.spacing.xs,
                            }}
                          >
                            <Text
                              variant="label"
                              style={{ color: tone.color }}
                            >
                              {item.category === "Institucional"
                                ? "Administrativo"
                                : item.category}
                            </Text>
                          </Box>
                          <Text variant="label" color="mutedText">
                            {formatDate(item.publishedAt)}
                          </Text>
                        </View>

                        <View className="gap-3">
                          <Text variant="headline">{item.title}</Text>
                          <Text color="mutedText">{item.summary}</Text>
                        </View>

                        <View
                          className="flex-row items-center justify-between"
                          style={{
                            borderTopWidth: 1,
                            borderTopColor: theme.colors.border,
                            paddingTop: theme.spacing.md,
                          }}
                        >
                          <View className="flex-row items-center gap-2">
                            <View
                              className="h-8 w-8 items-center justify-center rounded-full"
                              style={{ backgroundColor: "#f3ecf3" }}
                            >
                              <Ionicons
                                name="person"
                                size={14}
                                color={theme.colors.primary}
                              />
                            </View>
                            <Text variant="label">{item.author}</Text>
                          </View>
                          <Text variant="label" color="secondary">
                            Ler completo
                          </Text>
                        </View>
                      </Card>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}
