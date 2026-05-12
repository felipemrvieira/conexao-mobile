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
import { getDailyReports } from "../services/dailyReports.service";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  });
}

function getMoodLabel(value: string) {
  const normalized = value.toLowerCase();

  if (normalized.includes("curiosa") || normalized.includes("participativa")) {
    return "Sorriso";
  }

  if (normalized.includes("afet")) {
    return "Acolhido";
  }

  return "Tranquilo";
}

function getMealHighlight(value: string) {
  if (value.toLowerCase().includes("completo")) {
    return "Prato cheio";
  }

  if (value.toLowerCase().includes("parcial")) {
    return "Parcial";
  }

  return "Boa aceitacao";
}

function StatTile({
  icon,
  iconColor,
  iconBackground,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBackground: string;
  label: string;
  value: string;
}) {
  const theme = useTheme();

  return (
    <Card
      style={{
        flex: 1,
        minWidth: 148,
        borderRadius: 28,
        padding: theme.spacing.lg,
      }}
    >
      <Box gap="sm" style={{ alignItems: "center" }}>
        <Box
          radius="lg"
          style={{
            width: 48,
            height: 48,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: iconBackground,
          }}
        >
          <Ionicons name={icon} size={24} color={iconColor} />
        </Box>
        <Text variant="label" color="mutedText" align="center">
          {label}
        </Text>
        <Text variant="headline" align="center">
          {value}
        </Text>
      </Box>
    </Card>
  );
}

function TimelineItem({
  icon,
  title,
  time,
  description,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  time: string;
  description: string;
}) {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        gap: theme.spacing.md,
      }}
    >
      <View
        style={{
          alignItems: "center",
          width: 40,
        }}
      >
        <Box
          radius="pill"
          borderColor="border"
          borderWidth={2}
          backgroundColor="surface"
          style={{
            width: 40,
            height: 40,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name={icon} size={18} color={theme.colors.primary} />
        </Box>
        <View
          style={{
            flex: 1,
            width: 2,
            backgroundColor: "#eddcff",
            marginTop: theme.spacing.xs,
          }}
        />
      </View>

      <Card
        style={{
          flex: 1,
          padding: theme.spacing.lg,
          borderRadius: 24,
          ...theme.shadows.card,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: theme.spacing.md,
            marginBottom: theme.spacing.xs,
          }}
        >
          <Text variant="headline">{title}</Text>
          <Text variant="label" color="mutedText">
            {time}
          </Text>
        </View>
        <Text color="mutedText">{description}</Text>
      </Card>
    </View>
  );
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
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing["3xl"],
          gap: theme.spacing.xl,
        }}
      >
        <Box gap="md">
          <SectionHeader
            eyebrow="Acompanhamento diario"
            title="Rotina de hoje"
            description="Uma leitura mais humana do dia da crianca, com destaque pedagogico, bem-estar e linha do tempo."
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
        </Box>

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
            <View style={{ gap: theme.spacing.lg }}>
              <Card
                style={{
                  overflow: "hidden",
                  borderRadius: 32,
                  padding: 0,
                }}
              >
                <View
                  style={{
                    minHeight: 248,
                    flexDirection: "row",
                    flexWrap: "wrap",
                  }}
                >
                  <View
                    style={{
                      flexBasis: "48%",
                      minWidth: 220,
                      minHeight: 248,
                      backgroundColor: "#eddcff",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <View
                      style={{
                        position: "absolute",
                        top: -24,
                        right: -18,
                        width: 110,
                        height: 110,
                        borderRadius: 55,
                        backgroundColor: "#6ff7f6",
                        opacity: 0.5,
                      }}
                    />
                    <View
                      style={{
                        position: "absolute",
                        bottom: -34,
                        left: -18,
                        width: 150,
                        height: 150,
                        borderRadius: 75,
                        backgroundColor: "#ffdad6",
                        opacity: 0.55,
                      }}
                    />
                    <View
                      style={{
                        flex: 1,
                        justifyContent: "space-between",
                        padding: theme.spacing.xl,
                      }}
                    >
                      <Box
                        radius="pill"
                        style={{
                          alignSelf: "flex-start",
                          backgroundColor: "#ffe087",
                          paddingHorizontal: theme.spacing.md,
                          paddingVertical: theme.spacing.xs,
                        }}
                      >
                        <Text variant="label" color="text">
                          Destaque do dia
                        </Text>
                      </Box>

                      <View
                        style={{
                          width: 128,
                          height: 128,
                          borderRadius: 32,
                          backgroundColor: theme.colors.background,
                          alignItems: "center",
                          justifyContent: "center",
                          ...theme.shadows.card,
                        }}
                      >
                        <Ionicons
                          name="color-palette"
                          size={52}
                          color={theme.colors.primary}
                        />
                      </View>
                    </View>
                  </View>

                  <View
                    style={{
                      flex: 1,
                      minWidth: 220,
                      padding: theme.spacing.xl,
                      justifyContent: "center",
                      gap: theme.spacing.md,
                    }}
                  >
                    <Text variant="headline">{selectedReport.studentName}</Text>
                    <Text
                      style={{
                        fontSize: theme.typography.scale.headline.fontSize,
                        lineHeight: theme.typography.scale.headline.lineHeight,
                        fontFamily: theme.typography.families.display,
                        fontWeight: theme.typography.scale.headline.fontWeight,
                        color: theme.colors.primary,
                      }}
                    >
                      Pequeno artista
                    </Text>
                    <Text color="mutedText" style={{ fontStyle: "italic" }}>
                      "{selectedReport.highlight}"
                    </Text>
                    <Box
                      gap="xs"
                      radius="lg"
                      style={{
                        backgroundColor: "#e8fbfb",
                        padding: theme.spacing.md,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: theme.spacing.sm,
                        }}
                      >
                        <Ionicons
                          name="sparkles"
                          size={18}
                          color={theme.colors.secondary}
                        />
                        <Text variant="label" color="secondary">
                          Nota pedagogica
                        </Text>
                      </View>
                      <Text color="mutedText">{selectedReport.pedagogicalNote}</Text>
                    </Box>
                  </View>
                </View>
              </Card>

              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
                <StatTile
                  icon="restaurant"
                  iconColor={theme.colors.primary}
                  iconBackground={"#ffdad6"}
                  label="Alimentacao"
                  value={getMealHighlight(selectedReport.meals)}
                />
                <StatTile
                  icon="cloud"
                  iconColor={theme.colors.primary}
                  iconBackground={"#6ff7f6"}
                  label="Sono"
                  value={selectedReport.napDuration}
                />
                <StatTile
                  icon="water"
                  iconColor={theme.colors.primary}
                  iconBackground={"#eddcff"}
                  label="Entrada"
                  value={selectedReport.arrivalTime}
                />
                <StatTile
                  icon="happy"
                  iconColor={theme.colors.primary}
                  iconBackground={"#ffe087"}
                  label="Humor"
                  value={getMoodLabel(selectedReport.mood)}
                />
              </View>
            </View>

            <Card
              style={{
                borderRadius: 32,
                padding: theme.spacing.xl,
                gap: theme.spacing.lg,
              }}
            >
              <SectionHeader
                eyebrow="Historico"
                title="Linha do tempo"
                description="Eventos mais importantes do dia em uma leitura simples para as familias."
              />

              <View style={{ gap: theme.spacing.lg }}>
                <TimelineItem
                  icon="sunny"
                  title="Entrada na escola"
                  time={selectedReport.arrivalTime}
                  description={`Chegou para a escola e iniciou o dia com este clima: ${selectedReport.mood}`}
                />
                <TimelineItem
                  icon="color-palette"
                  title="Atividade principal"
                  time="10:30"
                  description={selectedReport.highlight}
                />
                <TimelineItem
                  icon="moon"
                  title="Hora do descanso"
                  time="13:30"
                  description={`${selectedReport.nap} Duracao registrada: ${selectedReport.napDuration}.`}
                />
              </View>
            </Card>

            <Box gap="md">
              <SectionHeader
                eyebrow="Registros"
                title="Outros dias"
                description="Selecione um registro para atualizar o destaque do topo."
              />

              {visibleItems.map((item) => {
                const active = selectedReport.id === item.id;

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setSelectedReportId(item.id)}
                  >
                    {({ pressed }) => (
                      <Card
                        active={active}
                        style={{
                          borderRadius: 28,
                          opacity: pressed ? 0.9 : 1,
                          gap: theme.spacing.md,
                        }}
                      >
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: theme.spacing.md,
                          }}
                        >
                          <View style={{ flex: 1, gap: theme.spacing.xs }}>
                            <Text variant="headline">{item.studentName}</Text>
                            <Text variant="label" color="mutedText">
                              {formatDate(item.date)}
                            </Text>
                          </View>

                          <Box
                            radius="pill"
                            style={{
                              backgroundColor: active
                                ? "#eddcff"
                                : theme.colors.background,
                              paddingHorizontal: theme.spacing.md,
                              paddingVertical: theme.spacing.xs,
                            }}
                          >
                            <Text
                              variant="label"
                              color={active ? "primary" : "mutedText"}
                            >
                              {active ? "Ativo" : "Selecionar"}
                            </Text>
                          </Box>
                        </View>

                        <Text color="mutedText">{item.highlight}</Text>

                        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
                          {[
                            `Alimentacao: ${getMealHighlight(item.meals)}`,
                            `Sono: ${item.napDuration}`,
                            `Humor: ${getMoodLabel(item.mood)}`,
                            `Saida: ${item.departureTime}`,
                          ].map((label) => (
                            <Box
                              key={label}
                              radius="pill"
                              style={{
                                backgroundColor: theme.colors.background,
                                paddingHorizontal: theme.spacing.md,
                                paddingVertical: theme.spacing.xs,
                                borderWidth: 1,
                                borderColor: theme.colors.border,
                              }}
                            >
                              <Text variant="label" color="mutedText">
                                {label}
                              </Text>
                            </Box>
                          ))}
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
