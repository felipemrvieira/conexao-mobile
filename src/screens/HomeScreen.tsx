import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, ScrollView, View } from "react-native";
import { currentTenant } from "../config/tenant/currentTenant";
import { env } from "../config/env";
import {
  Box,
  Button,
  Card,
  ErrorState,
  LoadingState,
  Logo,
  Screen,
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

const moduleLabels = {
  home: "Inicio",
  announcements: "Mensagens",
  calendar: "Agenda",
  dailyReports: "Rotina",
  pedagogicalActivities: "Atividades",
  gallery: "Fotos",
  messages: "Mensagens",
  notifications: "Notificacoes",
  studentProfile: "Perfil",
  schoolInfo: "Escola",
} as const;

const moduleIcons: Partial<
  Record<keyof typeof moduleLabels, keyof typeof Ionicons.glyphMap>
> = {
  announcements: "chatbubble-ellipses",
  calendar: "calendar",
  dailyReports: "restaurant",
  gallery: "images",
  pedagogicalActivities: "sparkles",
  studentProfile: "person-circle",
  schoolInfo: "school",
};

const moduleRoutes: Partial<
  Record<keyof typeof moduleLabels, keyof HomeStackParamList>
> = {
  announcements: "Announcements",
  calendar: "Calendar",
  dailyReports: "DailyReports",
  pedagogicalActivities: "PedagogicalActivities",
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
    return `Postado ha ${diffHours}h`;
  }

  const diffDays = Math.round(diffHours / 24);
  return `Postado ha ${diffDays} dia${diffDays > 1 ? "s" : ""}`;
}

function formatEventDate(value: string) {
  return new Date(value).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ShortcutCard({
  label,
  icon,
  accent,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  onPress?: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className="w-[48%]"
    >
      {({ pressed }) => (
        <Card
          style={{
            borderRadius: 32,
            opacity: pressed ? 0.88 : 1,
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: theme.spacing.xl,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.sm,
          }}
        >
          <View
            className="h-14 w-14 items-center justify-center rounded-full"
            style={{ backgroundColor: accent }}
          >
            <Ionicons name={icon} size={28} color={theme.colors.primary} />
          </View>
          <Text variant="label" align="center">
            {label}
          </Text>
        </Card>
      )}
    </Pressable>
  );
}

function RoutineMetric({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
}) {
  const theme = useTheme();

  return (
    <View
      className="min-w-[180px] flex-1 flex-row items-center gap-4 rounded-[24px]"
      style={{
        backgroundColor: "#f3ecf3",
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.lg,
      }}
    >
      <View
        className="h-12 w-12 items-center justify-center rounded-full"
        style={{ backgroundColor: accent }}
      >
        <Ionicons name={icon} size={22} color={theme.colors.primary} />
      </View>
      <View className="flex-1">
        <Text
          variant="label"
          color="mutedText"
          style={{ textTransform: "uppercase" }}
        >
          {label}
        </Text>
        <Text variant="headline">{value}</Text>
      </View>
    </View>
  );
}

export function HomeScreen() {
  const theme = useTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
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
    errorMessage: "Nao foi possivel carregar os dados iniciais da Home.",
  });

  const enabledModules = Object.entries(currentTenant.featureFlags)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key as keyof typeof moduleLabels);

  const directModules = enabledModules
    .filter((moduleKey) => moduleRoutes[moduleKey] && moduleIcons[moduleKey])
    .slice(0, 4);

  const nextEvent = data.events[0];
  const latestAnnouncement = data.announcements[0];
  const latestReport = data.reports[0];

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
        <View className="relative overflow-hidden">
          <View className="absolute right-0 top-0 opacity-10">
            <Ionicons name="sparkles" size={160} color={theme.colors.primary} />
          </View>

          <View className="gap-1">
            <Text variant="label" color="primary">
              {getGreeting()} • {env.appEnv}
            </Text>
            <Text variant="display">{`Ola, familias`}</Text>
            <Text color="mutedText">
              {currentTenant.schoolName} • {currentTenant.slogan}
            </Text>
          </View>
        </View>

        <View className="flex-row flex-wrap gap-4">
          {directModules.map((moduleKey, index) => {
            const route = moduleRoutes[moduleKey];
            const icon = moduleIcons[moduleKey];
            const accents = ["#d7baff", "#6ff7f6", "#ffe087", "#ffdad6"] as const;

            if (!route || !icon) {
              return null;
            }

            return (
              <ShortcutCard
                key={moduleKey}
                label={moduleLabels[moduleKey]}
                icon={icon}
                accent={accents[index % accents.length]}
                onPress={() => navigation.navigate(route)}
              />
            );
          })}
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
                }}
              >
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
                  <Text color="mutedText">{nextEvent.category}</Text>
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
                    Acompanhe como foi o dia da crianca na escola.
                  </Text>
                </View>

                <View className="flex-row flex-wrap gap-4">
                  <RoutineMetric
                    label="Alimentacao"
                    value="Excelente"
                    icon="restaurant"
                    accent="#6ff7f6"
                  />
                  <RoutineMetric
                    label="Sono"
                    value={latestReport.napDuration}
                    icon="moon"
                    accent="#d7baff"
                  />
                  <RoutineMetric
                    label="Humor"
                    value="Radiante"
                    icon="happy"
                    accent="#ffe087"
                  />
                </View>
              </Card>
            ) : null}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}
