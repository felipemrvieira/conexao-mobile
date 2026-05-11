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
import { getPedagogicalActivities } from "../services/pedagogicalActivities.service";

function formatStatus(value: "planned" | "in-progress" | "completed") {
  if (value === "planned") {
    return "Planejada";
  }

  if (value === "in-progress") {
    return "Em andamento";
  }

  return "Concluida";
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
            backgroundColor: theme.colors.primary,
            borderColor: theme.colors.primary,
          }}
        >
          <SectionHeader
            eyebrow="Planejamento"
            title="Atividades pedagogicas"
            description="Estrutura inicial para acompanhar propostas, objetivos, turmas e intencionalidade pedagogica."
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.sm }}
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
          <Box style={{ flexDirection: "row", gap: theme.spacing.sm }}>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Atividades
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
                Framework
              </Text>
              <Text variant="headline">BNCC</Text>
            </Box>
          </Box>
        </Card>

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
              <SectionHeader
                eyebrow="Atividade em destaque"
                title={selectedActivity.title}
                description={selectedActivity.objective}
              />
              <InfoRow label="Turma" value={selectedActivity.classroom} />
              <InfoRow label="Data prevista" value={selectedActivity.scheduledFor} />
              <InfoRow label="Campo de experiencia" value={selectedActivity.learningField} />
              <InfoRow label="Status" value={formatStatus(selectedActivity.status)} />
            </Card>

            <SectionHeader
              eyebrow="Planejamento"
              title="Linha de atividades"
              description="Base pronta para evoluir com objetivos, evidencias e organizacao por turma."
            />

            {filteredItems.map((item) => (
              <Card
                key={item.id}
                onPress={() => setSelectedActivityId(item.id)}
                active={selectedActivity.id === item.id}
              >
                <Text variant="label" color="secondary">
                  {item.classroom}
                </Text>
                <Text variant="headline">{item.title}</Text>
                <InfoRow label="Objetivo" value={item.objective} />
                <InfoRow label="Data prevista" value={item.scheduledFor} />
                <InfoRow label="Campo" value={item.learningField} />
                <InfoRow label="Materiais" value={item.materials} />
                <InfoRow label="Evidencia" value={item.evidenceType} />
                <InfoRow label="Status" value={formatStatus(item.status)} />
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
