import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { currentTenant } from "../config/tenant/currentTenant";
import { env } from "../config/env";
import { Box, Button, Card, Logo, Screen, Text } from "../design-system/components";
import { useTheme } from "../design-system/theme";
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

export function HomeScreen() {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<HomeState>({
    announcements: [],
    events: [],
    reports: [],
  });

  useEffect(() => {
    let isMounted = true;

    async function loadHome() {
      const [announcements, events, reports] = await Promise.all([
        getAnnouncements(),
        getCalendarEvents(),
        getDailyReports(),
      ]);

      if (isMounted) {
        setData({ announcements, events, reports });
        setLoading(false);
      }
    }

    void loadHome();

    return () => {
      isMounted = false;
    };
  }, []);

  const enabledModules = Object.entries(currentTenant.featureFlags)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key as keyof typeof moduleLabels);

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.xl,
        }}
      >
        <Card>
          <Logo width={180} height={72} />
          <Box gap="xs">
            <Text variant="label" color="secondary">
              {env.appEnv}
            </Text>
            <Text variant="display">{currentTenant.schoolName}</Text>
            <Text color="mutedText">{currentTenant.slogan}</Text>
          </Box>
          <Text>
            {getGreeting()}, esta Home e uma base mockada para validar tenant,
            tema e modulos habilitados.
          </Text>
          <Button title="Tenant atual" onPress={() => undefined} />
        </Card>

        <Card>
          <Text variant="headline">Atalhos habilitados</Text>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: theme.spacing.sm,
            }}
          >
            {enabledModules.map((moduleKey) => (
              <Box
                key={moduleKey}
                padding="sm"
                radius="pill"
                backgroundColor="background"
                borderColor="border"
                borderWidth={1}
              >
                <Text variant="label" color="primary">
                  {moduleLabels[moduleKey]}
                </Text>
              </Box>
            ))}
          </View>
        </Card>

        {loading ? (
          <Card style={{ alignItems: "center" }}>
            <ActivityIndicator color={theme.colors.primary} />
            <Text color="mutedText">Carregando dados mockados...</Text>
          </Card>
        ) : (
          <>
            <Card>
              <Text variant="headline">Comunicados recentes</Text>
              <Box gap="md">
                {data.announcements.map((announcement) => (
                  <Box key={announcement.id} gap="xs">
                    <Text variant="label">{announcement.title}</Text>
                    <Text color="mutedText">{announcement.summary}</Text>
                  </Box>
                ))}
              </Box>
            </Card>

            <Card>
              <Text variant="headline">Proximos eventos</Text>
              <Box gap="md">
                {data.events.map((event) => (
                  <Box key={event.id} gap="xs">
                    <Text variant="label">{event.title}</Text>
                    <Text color="mutedText">
                      {event.category} • {event.date}
                    </Text>
                  </Box>
                ))}
              </Box>
            </Card>

            <Card>
              <Text variant="headline">Rotina diaria</Text>
              <Box gap="md">
                {data.reports.map((report) => (
                  <Box key={report.id} gap="xs">
                    <Text variant="label">
                      {report.studentName} • {report.date}
                    </Text>
                    <Text color="mutedText">{report.highlight}</Text>
                    <Text color="mutedText">Alimentacao: {report.meals}</Text>
                    <Text color="mutedText">Descanso: {report.nap}</Text>
                    <Text color="mutedText">Humor: {report.mood}</Text>
                  </Box>
                ))}
              </Box>
            </Card>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
