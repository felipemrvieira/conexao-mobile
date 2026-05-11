import { Pressable, ScrollView, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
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
  announcements: "Comunicados",
  calendar: "Agenda",
  dailyReports: "Rotina diaria",
  pedagogicalActivities: "Atividades",
  gallery: "Galeria",
  messages: "Mensagens",
  notifications: "Notificacoes",
  studentProfile: "Perfil da crianca",
  schoolInfo: "Central da escola",
} as const;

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

  if (hour < 12) {
    return "Bom dia";
  }

  if (hour < 18) {
    return "Boa tarde";
  }

  return "Boa noite";
}

function formatLongDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function HomeMetric({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <Box
      style={{ flex: 1 }}
      padding="md"
      radius="lg"
      backgroundColor="background"
      borderColor="border"
      borderWidth={1}
      gap="xs"
    >
      <Text variant="label" color="mutedText">
        {label}
      </Text>
      <Text variant="headline">{value}</Text>
    </Box>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Box gap="xs">
      <Text variant="headline">{title}</Text>
      <Text color="mutedText">{description}</Text>
    </Box>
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
  const directModules = enabledModules.filter((moduleKey) => moduleRoutes[moduleKey]);
  const upcomingModules = enabledModules.filter((moduleKey) => !moduleRoutes[moduleKey]);
  const nextEvent = data.events[0];
  const latestAnnouncement = data.announcements[0];
  const latestReport = data.reports[0];

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.xl,
        }}
      >
        <Box
          backgroundColor="primary"
          radius="xl"
          padding="xl"
          gap="lg"
          style={theme.shadows.card}
        >
          <Logo width={168} height={68} />
          <Box gap="xs">
            <Text variant="label" style={{ color: theme.colors.buttonText }}>
              {env.appEnv} • {currentTenant.id}
            </Text>
            <Text
              variant="display"
              style={{ color: theme.colors.buttonText }}
            >
              {getGreeting()}, familias
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.82)" }}>
              {currentTenant.schoolName} • {currentTenant.slogan}
            </Text>
          </Box>

          <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
            <HomeMetric
              label="Comunicados"
              value={loading ? "..." : data.announcements.length}
            />
            <HomeMetric
              label="Eventos"
              value={loading ? "..." : data.events.length}
            />
            <HomeMetric
              label="Rotinas"
              value={loading ? "..." : data.reports.length}
            />
          </View>
        </Box>

        {loading ? (
          <LoadingState message="Carregando dados mockados..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar a Home"
            description={error}
            onRetry={() => void loadHomeData()}
          />
        ) : (
          <>
            <Card>
              <SectionHeader
                title="Acessos principais"
                description="Modulos ja habilitados para navegacao nesta fundacao."
              />
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: theme.spacing.sm,
                }}
              >
                {directModules.map((moduleKey) => {
                  const route = moduleRoutes[moduleKey];

                  return (
                    <Pressable
                      key={moduleKey}
                      onPress={() => {
                        if (route) {
                          navigation.navigate(route);
                        }
                      }}
                    >
                      {({ pressed }) => (
                        <Box
                          padding="md"
                          radius="lg"
                          backgroundColor="background"
                          borderColor="border"
                          borderWidth={1}
                          style={{
                            minWidth: 150,
                            opacity: pressed ? 0.72 : 1,
                          }}
                          gap="xs"
                        >
                          <Text variant="label" color="primary">
                            {moduleLabels[moduleKey]}
                          </Text>
                          <Text color="mutedText">
                            Abrir modulo demonstrativo
                          </Text>
                        </Box>
                      )}
                    </Pressable>
                  );
                })}
              </View>

              {upcomingModules.length > 0 ? (
                <Box gap="sm">
                  <Text variant="label" color="secondary">
                    Em breve
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      flexWrap: "wrap",
                      gap: theme.spacing.sm,
                    }}
                  >
                    {upcomingModules.map((moduleKey) => (
                      <Box
                        key={moduleKey}
                        padding="sm"
                        radius="pill"
                        backgroundColor="background"
                        borderColor="border"
                        borderWidth={1}
                        style={{ opacity: 0.6 }}
                      >
                        <Text variant="label" color="mutedText">
                          {moduleLabels[moduleKey]}
                        </Text>
                      </Box>
                    ))}
                  </View>
                </Box>
              ) : null}
            </Card>

            <Card>
              <SectionHeader
                title="Visao do dia"
                description="Resumo curto para validar a estrutura de dashboard inicial."
              />
              <View style={{ gap: theme.spacing.md }}>
                <Box
                  padding="md"
                  radius="lg"
                  backgroundColor="background"
                  borderColor="border"
                  borderWidth={1}
                  gap="xs"
                >
                  <Text variant="label" color="secondary">
                    Proximo evento
                  </Text>
                  {nextEvent ? (
                    <>
                      <Text variant="headline">{nextEvent.title}</Text>
                      <Text color="mutedText">
                        {nextEvent.category} • {formatDateTime(nextEvent.date)}
                      </Text>
                    </>
                  ) : (
                    <Text color="mutedText">Nenhum evento previsto.</Text>
                  )}
                </Box>

                <Box
                  padding="md"
                  radius="lg"
                  backgroundColor="background"
                  borderColor="border"
                  borderWidth={1}
                  gap="xs"
                >
                  <Text variant="label" color="secondary">
                    Ultimo comunicado
                  </Text>
                  {latestAnnouncement ? (
                    <>
                      <Text variant="headline">{latestAnnouncement.title}</Text>
                      <Text color="mutedText">
                        {latestAnnouncement.summary}
                      </Text>
                    </>
                  ) : (
                    <Text color="mutedText">Nenhum comunicado recente.</Text>
                  )}
                </Box>
              </View>
            </Card>

            <Card>
              <SectionHeader
                title="Comunicacao com familias"
                description="Resumo do fluxo de comunicacao institucional."
              />
              <Box gap="md">
                {data.announcements.map((announcement) => (
                  <Box
                    key={announcement.id}
                    gap="xs"
                    padding="md"
                    radius="lg"
                    backgroundColor="background"
                    borderColor="border"
                    borderWidth={1}
                  >
                    <Text variant="label" color="secondary">
                      {formatLongDate(announcement.publishedAt)}
                    </Text>
                    <Text variant="label">{announcement.title}</Text>
                    <Text color="mutedText">{announcement.summary}</Text>
                  </Box>
                ))}
              </Box>
              <Button
                title="Ver comunicados"
                variant="ghost"
                onPress={() => navigation.navigate("Announcements")}
              />
            </Card>

            <Card>
              <SectionHeader
                title="Agenda e rotina"
                description="Eventos da escola e registros diarios da crianca."
              />
              <Box gap="md">
                {data.events.map((event) => (
                  <Box
                    key={event.id}
                    gap="xs"
                    padding="md"
                    radius="lg"
                    backgroundColor="background"
                    borderColor="border"
                    borderWidth={1}
                  >
                    <Text variant="label">{event.title}</Text>
                    <Text color="mutedText">
                      {event.category} • {formatDateTime(event.date)}
                    </Text>
                  </Box>
                ))}
              </Box>
              <Button
                title="Ver agenda"
                variant="ghost"
                onPress={() => navigation.navigate("Calendar")}
              />
            </Card>

            <Card>
              <SectionHeader
                title="Rotina da crianca"
                description="Sintese de acompanhamento diario para evolucao futura."
              />
              {latestReport ? (
                <Box
                  gap="md"
                  padding="md"
                  radius="lg"
                  backgroundColor="background"
                  borderColor="border"
                  borderWidth={1}
                >
                  <Box gap="xs">
                    <Text variant="label">
                      {latestReport.studentName} • {latestReport.date}
                    </Text>
                    <Text color="mutedText">{latestReport.highlight}</Text>
                  </Box>
                  <View style={{ gap: theme.spacing.xs }}>
                    <Text color="mutedText">
                      Alimentacao: {latestReport.meals}
                    </Text>
                    <Text color="mutedText">Descanso: {latestReport.nap}</Text>
                    <Text color="mutedText">Humor: {latestReport.mood}</Text>
                  </View>
                </Box>
              ) : (
                <Text color="mutedText">
                  Nenhum registro de rotina disponivel.
                </Text>
              )}
              <Button
                title="Ver rotina diaria"
                variant="ghost"
                onPress={() => navigation.navigate("DailyReports")}
              />
            </Card>

            <Card>
              <SectionHeader
                title="Exploracao pedagogica"
                description="Atalho para a camada de atividades e objetivos."
              />
              <Box
                gap="sm"
                padding="md"
                radius="lg"
                backgroundColor="background"
                borderColor="border"
                borderWidth={1}
              >
                <Text variant="label">Framework atual</Text>
                <Text color="mutedText">
                  {currentTenant.moduleConfig.pedagogy.framework} • objetivos{" "}
                  {currentTenant.moduleConfig.pedagogy.showLearningObjectives
                    ? "visiveis"
                    : "ocultos"}
                </Text>
                <Button
                  title="Ver atividades pedagogicas"
                  variant="ghost"
                  onPress={() => navigation.navigate("PedagogicalActivities")}
                />
              </Box>
            </Card>

            <Card>
              <SectionHeader
                title="Contexto da implementacao"
                description="Indicadores da fundacao atual para proxima evolucao."
              />
              <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                <HomeMetric label="Tenant" value={currentTenant.id} />
                <HomeMetric label="Tab atual" value="Inicio" />
              </View>
              <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                <HomeMetric label="Comunicados" value={data.announcements.length} />
                <HomeMetric label="Eventos" value={data.events.length} />
              </View>
              <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                <HomeMetric label="Rotinas" value={data.reports.length} />
                <HomeMetric label="Modulos" value={directModules.length} />
              </View>
            </Card>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
