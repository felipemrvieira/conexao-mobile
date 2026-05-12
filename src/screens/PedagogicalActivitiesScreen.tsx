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
  SectionHeader,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import { getPedagogicalActivities } from "../services/pedagogicalActivities.service";
import type { PedagogicalActivity } from "../types/models";

function formatStatus(value: "planned" | "in-progress" | "completed") {
  if (value === "planned") {
    return "Planejada";
  }

  if (value === "in-progress") {
    return "Em andamento";
  }

  return "Concluida";
}

function getStatusChipColors(
  status: PedagogicalActivity["status"],
  theme: ReturnType<typeof useTheme>,
) {
  if (status === "completed") {
    return {
      background: "rgba(111,247,246,0.28)",
      color: theme.colors.secondary,
      icon: "checkmark-circle" as const,
    };
  }

  if (status === "in-progress") {
    return {
      background: "rgba(255,218,214,0.52)",
      color: theme.colors.primary,
      icon: "time" as const,
    };
  }

  return {
    background: "rgba(237,220,255,0.72)",
    color: theme.colors.primary,
    icon: "ellipse" as const,
  };
}

function ActivityPoster({
  activity,
}: {
  activity: PedagogicalActivity;
}) {
  const theme = useTheme();

  return (
    <Box
      radius="xl"
      style={{
        minHeight: 280,
        overflow: "hidden",
        backgroundColor: theme.colors.primary,
      }}
    >
      <Box
        style={{
          position: "absolute",
          top: -24,
          right: -12,
          width: 160,
          height: 160,
          borderRadius: 999,
          backgroundColor: "rgba(111,247,246,0.24)",
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -28,
          left: -18,
          width: 180,
          height: 180,
          borderRadius: 999,
          backgroundColor: "rgba(255,218,214,0.2)",
        }}
      />
      <Box
        style={{
          position: "absolute",
          top: 68,
          left: 28,
          width: 88,
          height: 88,
          borderRadius: 28,
          backgroundColor: "rgba(255,255,255,0.16)",
          alignItems: "center",
          justifyContent: "center",
          transform: [{ rotate: "-10deg" }],
        }}
      >
        <Ionicons
          name="color-palette"
          size={34}
          color={theme.colors.buttonText}
        />
      </Box>
      <Box
        style={{
          position: "absolute",
          right: 26,
          bottom: 42,
          width: 74,
          height: 74,
          borderRadius: 24,
          backgroundColor: "rgba(255,224,135,0.22)",
          alignItems: "center",
          justifyContent: "center",
          transform: [{ rotate: "12deg" }],
        }}
      >
        <Ionicons
          name="leaf"
          size={28}
          color={theme.colors.buttonText}
        />
      </Box>
      <Box
        style={{
          flex: 1,
          justifyContent: "flex-end",
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.xl,
        }}
        gap="sm"
      >
        <Text variant="headline" style={{ color: theme.colors.buttonText }}>
          {activity.title}
        </Text>
        <Text style={{ color: "rgba(255,255,255,0.86)" }}>
          {activity.classroom} • {activity.learningField}
        </Text>
      </Box>
    </Box>
  );
}

export function PedagogicalActivitiesScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getPedagogicalActivities,
    initialData: [],
    errorMessage: "Nao foi possivel carregar as atividades pedagogicas.",
  });
  const [statusFilter, setStatusFilter] = useState<"all" | "planned" | "in-progress" | "completed">("all");
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const filteredItems =
    statusFilter === "all"
      ? items
      : items.filter((item) => item.status === statusFilter);
  const selectedActivity =
    filteredItems.find((item) => item.id === selectedActivityId) ?? filteredItems[0];
  const selectedStatusColors = selectedActivity
    ? getStatusChipColors(selectedActivity.status, theme)
    : null;

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing["3xl"] * 2,
          gap: theme.spacing.xl,
        }}
      >
        <Box
          style={{
            marginHorizontal: -theme.spacing.xl,
            paddingHorizontal: theme.spacing.xl,
            paddingTop: theme.spacing.xl,
            paddingBottom: theme.spacing["2xl"],
            backgroundColor: "rgba(237,220,255,0.72)",
          }}
          gap="lg"
        >
          <Box
            style={{
              position: "absolute",
              top: 16,
              right: 10,
              width: 140,
              height: 140,
              borderRadius: 44,
              backgroundColor: "rgba(111,247,246,0.22)",
              transform: [{ rotate: "18deg" }],
            }}
          />
          <Box
            style={{
              position: "absolute",
              bottom: -20,
              left: -12,
              width: 190,
              height: 190,
              borderRadius: 999,
              backgroundColor: "rgba(255,218,214,0.18)",
            }}
          />
          <Box gap="sm" style={{ maxWidth: 320 }}>
            <Text variant="label" color="primary">
              Pedagogia digital
            </Text>
            <Text variant="display">Atividades pedagogicas</Text>
          </Box>
        </Box>

        <Box
          radius="pill"
          backgroundColor="surface"
          borderColor="border"
          borderWidth={1}
          style={{
            padding: 4,
            alignSelf: "flex-start",
            ...theme.shadows.card,
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.xs }}
          >
            <Button
              title="Todas"
              variant={statusFilter === "all" ? "primary" : "ghost"}
              onPress={() => setStatusFilter("all")}
            />
            <Button
              title="Planejadas"
              variant={statusFilter === "planned" ? "primary" : "ghost"}
              onPress={() => setStatusFilter("planned")}
            />
            <Button
              title="Em andamento"
              variant={statusFilter === "in-progress" ? "primary" : "ghost"}
              onPress={() => setStatusFilter("in-progress")}
            />
            <Button
              title="Concluidas"
              variant={statusFilter === "completed" ? "primary" : "ghost"}
              onPress={() => setStatusFilter("completed")}
            />
          </ScrollView>
        </Box>

        {loading ? (
          <LoadingState message="Carregando atividades pedagogicas..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="Nenhuma atividade neste filtro"
            description="Ajuste o status para visualizar outras atividades do planejamento."
          />
        ) : (
          <>
            <Card>
              <View style={{ gap: theme.spacing.xl }}>
                <ActivityPoster activity={selectedActivity} />

                <Box gap="lg">
                  <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.sm }}>
                    <Box
                      radius="pill"
                      style={{
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.sm,
                        backgroundColor: selectedStatusColors?.background,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: theme.spacing.xs,
                      }}
                    >
                      {selectedStatusColors ? (
                        <Ionicons
                          name={selectedStatusColors.icon}
                          size={16}
                          color={selectedStatusColors.color}
                        />
                      ) : null}
                      <Text
                        variant="label"
                        style={{ color: selectedStatusColors?.color ?? theme.colors.primary }}
                      >
                        {formatStatus(selectedActivity.status)}
                      </Text>
                    </Box>
                  </View>

                  <Text variant="display">{selectedActivity.title}</Text>

                  <View style={{ gap: theme.spacing.lg }}>
                    <View style={{ flexDirection: "row", gap: theme.spacing.lg }}>
                      <Box style={{ flex: 1, flexDirection: "row", gap: theme.spacing.md }}>
                        <Box
                          radius="xl"
                          style={{
                            width: 44,
                            height: 44,
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(237,220,255,0.8)",
                          }}
                        >
                          <Ionicons name="flag" size={20} color={theme.colors.primary} />
                        </Box>
                        <Box gap="xs" style={{ flex: 1 }}>
                          <Text variant="label" color="mutedText">
                            Objetivo
                          </Text>
                          <Text>{selectedActivity.objective}</Text>
                        </Box>
                      </Box>
                    </View>

                    <View style={{ flexDirection: "row", gap: theme.spacing.lg }}>
                      <Box style={{ flex: 1, flexDirection: "row", gap: theme.spacing.md }}>
                        <Box
                          radius="xl"
                          style={{
                            width: 44,
                            height: 44,
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(111,247,246,0.3)",
                          }}
                        >
                          <Ionicons name="people" size={20} color={theme.colors.secondary} />
                        </Box>
                        <Box gap="xs" style={{ flex: 1 }}>
                          <Text variant="label" color="mutedText">
                            Turma
                          </Text>
                          <Text>{selectedActivity.classroom}</Text>
                        </Box>
                      </Box>
                    </View>

                    <View style={{ flexDirection: "row", gap: theme.spacing.lg }}>
                      <Box style={{ flex: 1, flexDirection: "row", gap: theme.spacing.md }}>
                        <Box
                          radius="xl"
                          style={{
                            width: 44,
                            height: 44,
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(255,224,135,0.38)",
                          }}
                        >
                          <Ionicons name="color-palette" size={20} color="#735c00" />
                        </Box>
                        <Box gap="xs" style={{ flex: 1 }}>
                          <Text variant="label" color="mutedText">
                            Campo de experiencia
                          </Text>
                          <Text>{selectedActivity.learningField}</Text>
                        </Box>
                      </Box>
                    </View>

                    <Button title="Iniciar atividade" />
                  </View>
                </Box>
              </View>
            </Card>

            <SectionHeader
              eyebrow="Registro"
              title="Historico de atividades"
              description="Acompanhe o progresso pedagogico das propostas e selecione um item para atualizar o destaque."
            />

            <Box gap="md">
              {filteredItems.map((item, index) => {
                const chip = getStatusChipColors(item.status, theme);
                const iconName =
                  index % 3 === 0
                    ? "musical-notes"
                    : index % 3 === 1
                      ? "leaf"
                      : "brush";

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setSelectedActivityId(item.id)}
                  >
                    {({ pressed }) => (
                      <Box
                        backgroundColor="surface"
                        radius="xl"
                        borderColor={selectedActivity.id === item.id ? "primary" : "border"}
                        borderWidth={selectedActivity.id === item.id ? 2 : 1}
                        style={{
                          padding: theme.spacing.xl,
                          opacity: pressed ? 0.84 : 1,
                          ...theme.shadows.card,
                        }}
                      >
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: theme.spacing.lg,
                          }}
                        >
                          <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.lg, flex: 1 }}>
                            <Box
                              radius="xl"
                              style={{
                                width: 56,
                                height: 56,
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: theme.colors.buttonText,
                              }}
                            >
                              <Ionicons
                                name={iconName}
                                size={24}
                                color={
                                  iconName === "leaf"
                                    ? theme.colors.secondary
                                    : iconName === "brush"
                                      ? "#735c00"
                                      : theme.colors.primary
                                }
                              />
                            </Box>
                            <Box gap="xs" style={{ flex: 1 }}>
                              <Text variant="headline">{item.title}</Text>
                              <Text color="mutedText">
                                {item.scheduledFor} • {item.classroom}
                              </Text>
                            </Box>
                          </View>

                          <View style={{ alignItems: "flex-end", gap: theme.spacing.md }}>
                            <Box
                              radius="pill"
                              style={{
                                paddingHorizontal: theme.spacing.md,
                                paddingVertical: theme.spacing.sm,
                                backgroundColor: chip.background,
                                flexDirection: "row",
                                alignItems: "center",
                                gap: theme.spacing.xs,
                              }}
                            >
                              <Ionicons
                                name={chip.icon}
                                size={16}
                                color={chip.color}
                              />
                              <Text variant="label" style={{ color: chip.color }}>
                                {formatStatus(item.status)}
                              </Text>
                            </Box>
                            <Ionicons
                              name="ellipsis-vertical"
                              size={18}
                              color={theme.colors.mutedText}
                            />
                          </View>
                        </View>
                      </Box>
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
