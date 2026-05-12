import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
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
  StatusBadge,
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
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing["3xl"] * 2,
          gap: theme.spacing.xl,
        }}
      >
        <Box
          className="gap-4"
          style={{
            marginHorizontal: -theme.spacing.xl,
            paddingHorizontal: theme.spacing.xl,
            paddingTop: theme.spacing.xl,
            paddingBottom: theme.spacing["2xl"],
            backgroundColor: "rgba(237,220,255,0.72)",
          }}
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
          <Box className="gap-2" style={{ maxWidth: 320 }}>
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
          className="self-start"
          style={{
            padding: 4,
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
              <View className="gap-6">
                <EditorialPoster
                  minHeight={280}
                  backgroundColor={theme.colors.primary}
                  title={selectedActivity.title}
                  subtitle={`${selectedActivity.classroom} • ${selectedActivity.learningField}`}
                  primaryIconName="color-palette"
                  secondaryIconName="leaf"
                  topRightBlobColor="rgba(111,247,246,0.24)"
                  bottomLeftBlobColor="rgba(255,218,214,0.2)"
                  secondaryIconBackground="rgba(255,224,135,0.22)"
                />

                <Box className="gap-4">
                  <View className="flex-row items-center gap-2">
                    {selectedStatusColors ? (
                      <StatusBadge
                        label={formatStatus(selectedActivity.status)}
                        icon={selectedStatusColors.icon}
                        backgroundColor={selectedStatusColors.background}
                        color={selectedStatusColors.color}
                      />
                    ) : null}
                  </View>

                  <Text variant="display">{selectedActivity.title}</Text>

                  <View className="gap-4">
                    <IconDetailRow
                      icon="flag"
                      label="Objetivo"
                      value={selectedActivity.objective}
                      iconBackground="rgba(237,220,255,0.8)"
                      iconColor={theme.colors.primary}
                    />

                    <IconDetailRow
                      icon="people"
                      label="Turma"
                      value={selectedActivity.classroom}
                      iconBackground="rgba(111,247,246,0.3)"
                      iconColor={theme.colors.secondary}
                    />

                    <IconDetailRow
                      icon="color-palette"
                      label="Campo de experiencia"
                      value={selectedActivity.learningField}
                      iconBackground="rgba(255,224,135,0.38)"
                      iconColor="#735c00"
                    />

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

            <Box className="gap-3">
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
                        <View className="flex-row items-center justify-between gap-4">
                          <View className="flex-1 flex-row items-center gap-4">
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

                          <View className="items-end" style={{ gap: theme.spacing.md }}>
                            <StatusBadge
                              label={formatStatus(item.status)}
                              icon={chip.icon}
                              backgroundColor={chip.background}
                              color={chip.color}
                            />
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
