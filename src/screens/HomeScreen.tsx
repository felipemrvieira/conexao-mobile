import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, ScrollView, View } from "react-native";
import { useState } from "react";
import { currentTenant } from "../config/tenant/currentTenant";
import { env } from "../config/env";
import {
  Box,
  Button,
  Card,
  ErrorState,
  HomeEditorialHeader,
  LoadingState,
  Screen,
  ShortcutTile,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import type { HomeStackParamList } from "../navigation/types";
import { getAnnouncements } from "../services/announcements.service";
import { getCalendarEvents } from "../services/calendar.service";
import { getDailyReports } from "../services/dailyReports.service";
import type { Announcement, CalendarEvent, DailyReport } from "../types/models";

type HomeState = {
  announcements: Announcement[];
  events: CalendarEvent[];
  reports: DailyReport[];
};

type ShortcutDefinition = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  iconColor?: string;
  route?: keyof HomeStackParamList;
  tabRoute?: "Avisos" | "Agenda" | "Rotina" | "Escola";
};

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

function formatTimeAgo(value: string) {
  const now = Date.now();
  const published = new Date(value).getTime();
  const diffHours = Math.max(1, Math.round((now - published) / (1000 * 60 * 60)));

  if (diffHours < 24) {
    return `Postado há ${diffHours}h`;
  }

  const diffDays = Math.round(diffHours / 24);
  return `Postado há ${diffDays} dia${diffDays > 1 ? "s" : ""}`;
}

function formatEventDate(value: string) {
  return new Date(value).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getFamilyGreetingName(reports: DailyReport[]) {
  const studentName = reports[0]?.studentName;

  if (!studentName) {
    return "Famílias";
  }

  const parts = studentName.split(" ").filter(Boolean);
  const familyName = parts.length > 1 ? parts[parts.length - 1] : studentName;

  return `Família ${familyName}`;
}

export function HomeScreen() {
  const theme = useTheme();
  const [shortcutsContainerWidth, setShortcutsContainerWidth] = useState(0);
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const rootNavigation = navigation.getParent();
  const {
    data,
    loading,
    error,
    reload: loadHomeData,
  } = useAsyncData<HomeState>({
    loader: async () => {
      const [announcements, events, reports] = await Promise.all([
        getAnnouncements(),
        getCalendarEvents(),
        getDailyReports(),
      ]);

      return { announcements, events, reports };
    },
    initialData: {
      announcements: [],
      events: [],
      reports: [],
    },
    errorMessage: "Não foi possível carregar os dados iniciais da Home.",
  });

  const enabledModules = Object.entries(currentTenant.featureFlags)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  const shortcuts = [
    {
      key: "announcements",
      label: "Mensagens",
      icon: "chatbubble-outline" as const,
      accent: "#d7baff",
      iconColor: theme.colors.primary,
      route: "Announcements",
    },
    {
      key: "pedagogicalActivities",
      label: "Notas",
      icon: "star-outline" as const,
      accent: "#6ff7f6",
      iconColor: theme.colors.secondary,
      route: "PedagogicalActivities",
    },
    {
      key: "gallery",
      label: "Fotos",
      icon: "images-outline" as const,
      accent: "#ffe087",
      iconColor: "#735c00",
      tabRoute: "Escola",
    },
    {
      key: "dailyReports",
      label: "Cardápio",
      icon: "restaurant-outline" as const,
      accent: "#ffdad6",
      iconColor: "#93000a",
      route: "DailyReports",
    },
  ] satisfies ShortcutDefinition[];

  const nextEvent = data.events[0];
  const latestAnnouncement = data.announcements[0];
  const latestReport = data.reports[0];
  const familyGreetingName = getFamilyGreetingName(data.reports);
  const visibleShortcuts = shortcuts.filter((item) => enabledModules.includes(item.key));
  const shortcutsGap = theme.spacing.md;
  const shortcutTileWidth =
    shortcutsContainerWidth > 0
      ? (shortcutsContainerWidth - shortcutsGap) / 2
      : undefined;
  const shortcutRows = visibleShortcuts.reduce<ShortcutDefinition[][]>((rows, shortcut, index) => {
    if (index % 2 === 0) {
      rows.push([shortcut]);
      return rows;
    }

    rows[rows.length - 1].push(shortcut);
    return rows;
  }, []);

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
        <HomeEditorialHeader
          eyebrow={`${getGreeting()} • ${env.appEnv}`}
          title={`Olá, ${familyGreetingName}!`}
          description={currentTenant.slogan}
        />

        <View
          onLayout={(event) => {
            setShortcutsContainerWidth(event.nativeEvent.layout.width);
          }}
          style={{
            width: "100%",
            rowGap: theme.spacing.md,
            marginBottom: theme.spacing.lg,
          }}
        >
          {shortcutRows.map((row, rowIndex) => (
            <View
              key={`shortcut-row-${rowIndex}`}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom:
                  rowIndex === shortcutRows.length - 1 ? 0 : theme.spacing.md,
              }}
            >
              {row.map((shortcut) => (
                <ShortcutTile
                  key={shortcut.key}
                  label={shortcut.label}
                  icon={shortcut.icon}
                  accent={shortcut.accent}
                  iconColor={shortcut.iconColor}
                  width={shortcutTileWidth}
                  onPress={() => {
                    if (shortcut.route) {
                      navigation.navigate(shortcut.route);
                      return;
                    }

                    if (shortcut.tabRoute) {
                      rootNavigation?.navigate(shortcut.tabRoute);
                    }
                  }}
                />
              ))}
              {row.length === 1 ? <View style={{ width: shortcutTileWidth }} /> : null}
            </View>
          ))}
        </View>

        {loading ? (
          <LoadingState message="Carregando dados mockados..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar a Home"
            description={error}
            onRetry={() => void loadHomeData()}
          />
        ) : (
          <View className="gap-6">
            {latestAnnouncement ? (
              <Card
                style={{
                  borderRadius: 40,
                  padding: theme.spacing.xl,
                  gap: theme.spacing.lg,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 96,
                    height: 96,
                    borderBottomLeftRadius: 96,
                    backgroundColor: "#d7baff",
                    opacity: 0.22,
                  }}
                />
                <View className="flex-row items-center gap-2">
                  <Ionicons
                    name="megaphone"
                    size={18}
                    color={theme.colors.primary}
                  />
                  <Text variant="label" color="primary">
                    Comunicado oficial
                  </Text>
                </View>

                <View className="gap-3">
                  <Text variant="headline">{latestAnnouncement.title}</Text>
                  <Text color="mutedText">{latestAnnouncement.summary}</Text>
                </View>

                <View
                  className="flex-row items-center justify-between"
                  style={{
                    borderTopWidth: 1,
                    borderTopColor: theme.colors.border,
                    paddingTop: theme.spacing.md,
                  }}
                >
                  <Text color="mutedText">
                    {formatTimeAgo(latestAnnouncement.publishedAt)}
                  </Text>
                  <Button
                    title="Ver mais"
                    variant="primary"
                    onPress={() => navigation.navigate("Announcements")}
                  />
                </View>
              </Card>
            ) : null}

            {nextEvent ? (
              <Card
                style={{
                  borderRadius: 40,
                  padding: theme.spacing.xl,
                  backgroundColor: "#6ff7f6",
                  borderColor: "#6ff7f6",
                  gap: theme.spacing.lg,
                }}
              >
                <View className="flex-row items-center justify-between">
                  <Box
                    radius="pill"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.42)",
                      paddingHorizontal: theme.spacing.md,
                      paddingVertical: theme.spacing.xs,
                    }}
                  >
                    <Text variant="label">Evento</Text>
                  </Box>
                  <Ionicons name="calendar" size={20} color={theme.colors.primary} />
                </View>

                <View className="gap-2">
                  <Text variant="headline">{nextEvent.title}</Text>
                  <Text color="mutedText">
                    {`${nextEvent.category} • ${nextEvent.audience}`}
                  </Text>
                </View>

                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Ionicons
                      name="calendar-outline"
                      size={18}
                      color={theme.colors.primary}
                    />
                    <Text>{formatEventDate(nextEvent.date)}</Text>
                  </View>
                  <View className="flex-row items-center gap-2">
                    <Ionicons
                      name="location-outline"
                      size={18}
                      color={theme.colors.primary}
                    />
                    <Text>{nextEvent.location}</Text>
                  </View>
                </View>
              </Card>
            ) : null}

            {latestReport ? (
              <Card
                style={{
                  borderRadius: 40,
                  padding: theme.spacing.xl,
                  gap: theme.spacing.lg,
                }}
              >
                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Ionicons
                      name="document-text"
                      size={18}
                      color={theme.colors.secondary}
                    />
                    <Text variant="headline">Resumo da rotina</Text>
                  </View>
                  <Text color="mutedText">
                    Acompanhe como foi o dia da criança na escola.
                  </Text>
                </View>

                <View className="flex-row flex-wrap gap-4">
                  {[
                    {
                      label: "ALIMENTACAO",
                      value: "Excelente",
                      icon: "restaurant",
                      accent: "#6ff7f6",
                      color: theme.colors.secondary,
                    },
                    {
                      label: "SONO",
                      value: latestReport.napDuration,
                      icon: "moon",
                      accent: "#d7baff",
                      color: theme.colors.primary,
                    },
                    {
                      label: "HUMOR",
                      value: "Radiante",
                      icon: "happy",
                      accent: "#ffe087",
                      color: "#735c00",
                    },
                  ].map((metric) => (
                    <Box
                      key={metric.label}
                      backgroundColor="background"
                      radius="xl"
                      className="flex-row items-center gap-4"
                      style={{
                        flex: 1,
                        minWidth: 180,
                        paddingHorizontal: theme.spacing.lg,
                        paddingVertical: theme.spacing.lg,
                      }}
                    >
                      <View
                        className="h-12 w-12 items-center justify-center rounded-full"
                        style={{ backgroundColor: metric.accent }}
                      >
                        <Ionicons
                          name={metric.icon as keyof typeof Ionicons.glyphMap}
                          size={22}
                          color={metric.color}
                        />
                      </View>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text
                          variant="label"
                          color="mutedText"
                          style={{
                            fontSize: 11,
                            letterSpacing: 0.2,
                          }}
                        >
                          {metric.label}
                        </Text>
                        <Text
                          variant="headline"
                          style={{ color: metric.color }}
                        >
                          {metric.value}
                        </Text>
                      </View>
                    </Box>
                  ))}
                </View>
              </Card>
            ) : null}
          </View>
        )}
      </ScrollView>

      <Pressable
        onPress={() => rootNavigation?.navigate("Escola")}
        style={{
          position: "absolute",
          right: theme.spacing.xl,
          bottom: 104,
        }}
      >
        {({ pressed }) => (
          <View
            className="h-14 w-14 items-center justify-center rounded-full"
            style={{
              backgroundColor: theme.colors.secondary,
              opacity: pressed ? 0.88 : 1,
              ...theme.shadows.card,
            }}
          >
            <Ionicons
              name="headset-outline"
              size={24}
              color={theme.colors.buttonText}
            />
          </View>
        )}
      </Pressable>
    </Screen>
  );
}
