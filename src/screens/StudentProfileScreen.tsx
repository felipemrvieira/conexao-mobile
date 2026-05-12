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
import { getStudents } from "../services/students.service";
import type { StudentProfile } from "../types/models";

function getAccentColors(
  accent: StudentProfile["avatarAccent"],
  theme: ReturnType<typeof useTheme>,
) {
  if (accent === "blue") {
    return {
      outer: theme.colors.secondary,
      inner: "rgba(111,247,246,0.28)",
    };
  }

  if (accent === "orange") {
    return {
      outer: "#cda721",
      inner: "rgba(255,218,214,0.7)",
    };
  }

  return {
    outer: theme.colors.primary,
    inner: "rgba(255,224,135,0.75)",
  };
}

function formatBirthDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function ActionStrip({
  title,
  description,
  tone = "primary",
  icon,
}: {
  title: string;
  description: string;
  tone?: "primary" | "secondary";
  icon: keyof typeof Ionicons.glyphMap;
}) {
  const theme = useTheme();
  const backgroundColor =
    tone === "secondary" ? theme.colors.secondary : theme.colors.primary;

  return (
    <Pressable>
      {({ pressed }) => (
        <Box
          radius="xl"
          style={{
            flex: 1,
            backgroundColor,
            paddingHorizontal: theme.spacing.xl,
            paddingVertical: theme.spacing.xl,
            opacity: pressed ? 0.82 : 1,
            ...theme.shadows.card,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: theme.spacing.md,
            }}
          >
            <Box gap="xs" style={{ flex: 1 }}>
              <Text variant="headline" style={{ color: theme.colors.buttonText }}>
                {title}
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.82)" }}>
                {description}
              </Text>
            </Box>
            <Box
              radius="pill"
              style={{
                width: 48,
                height: 48,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255,255,255,0.18)",
              }}
            >
              <Ionicons
                name={icon}
                size={24}
                color={theme.colors.buttonText}
              />
            </Box>
          </View>
        </Box>
      )}
    </Pressable>
  );
}

export function StudentProfileScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getStudents,
    initialData: [],
    errorMessage: "Nao foi possivel carregar os perfis no momento.",
  });
  const [classroomFilter, setClassroomFilter] = useState<"all" | "Infantil 4" | "Infantil 5">("all");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const filteredItems =
    classroomFilter === "all"
      ? items
      : items.filter((item) => item.classroom === classroomFilter);
  const selectedStudent =
    filteredItems.find((item) => item.id === selectedStudentId) ?? filteredItems[0];
  const accent = selectedStudent
    ? getAccentColors(selectedStudent.avatarAccent, theme)
    : null;

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.xl,
        }}
      >
        <Card
          style={{
            backgroundColor: theme.colors.primary,
            borderColor: theme.colors.primary,
          }}
        >
          <SectionHeader
            eyebrow="Acompanhamento individual"
            title="Perfil da crianca"
            description="Informacoes essenciais da crianca, da familia e dos acessos institucionais."
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: theme.spacing.sm }}
          >
            <Button
              title="Todos"
              variant={classroomFilter === "all" ? "primary" : "ghost"}
              onPress={() => setClassroomFilter("all")}
            />
            <Button
              title="Infantil 4"
              variant={classroomFilter === "Infantil 4" ? "primary" : "ghost"}
              onPress={() => setClassroomFilter("Infantil 4")}
            />
            <Button
              title="Infantil 5"
              variant={classroomFilter === "Infantil 5" ? "primary" : "ghost"}
              onPress={() => setClassroomFilter("Infantil 5")}
            />
          </ScrollView>
          <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
            <Box
              style={{ flex: 1 }}
              padding="md"
              radius="lg"
              backgroundColor="background"
              gap="xs"
            >
              <Text variant="label" color="mutedText">
                Perfis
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
                Turma atual
              </Text>
              <Text variant="headline">
                {loading || !selectedStudent ? "--" : selectedStudent.classroom}
              </Text>
            </Box>
          </View>
        </Card>

        {loading ? (
          <LoadingState message="Carregando perfis..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="Nenhum perfil neste filtro"
            description="Ajuste a turma para visualizar outros perfis de criancas."
          />
        ) : (
          <>
            <View style={{ alignItems: "center", gap: theme.spacing.lg }}>
              <Box
                radius="pill"
                style={{
                  width: 164,
                  height: 164,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: accent?.outer,
                  padding: 6,
                  ...theme.shadows.card,
                }}
              >
                <Box
                  radius="pill"
                  style={{
                    width: "100%",
                    height: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 4,
                    borderColor: theme.colors.buttonText,
                    backgroundColor: accent?.inner,
                  }}
                >
                  <Ionicons
                    name="happy"
                    size={72}
                    color={theme.colors.primary}
                  />
                </Box>
                <Pressable
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                  }}
                >
                  {({ pressed }) => (
                    <Box
                      radius="pill"
                      style={{
                        width: 48,
                        height: 48,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: theme.colors.primary,
                        borderWidth: 4,
                        borderColor: theme.colors.buttonText,
                        opacity: pressed ? 0.8 : 1,
                      }}
                    >
                      <Ionicons
                        name="swap-horizontal"
                        size={20}
                        color={theme.colors.buttonText}
                      />
                    </Box>
                  )}
                </Pressable>
              </Box>

              <Box gap="sm" style={{ alignItems: "center" }}>
                <Text variant="display" align="center">
                  {selectedStudent.name}
                </Text>
                <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                  <Box
                    backgroundColor="background"
                    radius="pill"
                    style={{ paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.sm }}
                  >
                    <Text variant="label" color="primary">
                      {selectedStudent.age} anos
                    </Text>
                  </Box>
                  <Box
                    backgroundColor="surface"
                    radius="pill"
                    style={{
                      paddingHorizontal: theme.spacing.lg,
                      paddingVertical: theme.spacing.sm,
                      borderWidth: 1,
                      borderColor: theme.colors.secondary,
                    }}
                  >
                    <Text variant="label" color="secondary">
                      {selectedStudent.classroom}
                    </Text>
                  </Box>
                </View>
              </Box>
            </View>

            <View style={{ gap: theme.spacing.lg }}>
              <Card
                style={{
                  borderColor: "#cda721",
                  borderWidth: 2,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
                  <Box
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 999,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#cda721",
                    }}
                  >
                    <Ionicons name="warning" size={20} color={theme.colors.buttonText} />
                  </Box>
                  <Text variant="headline">Saude</Text>
                </View>
                <Box
                  radius="xl"
                  style={{
                    padding: theme.spacing.lg,
                    backgroundColor: "rgba(255,224,135,0.34)",
                    borderLeftWidth: 4,
                    borderLeftColor: "#cda721",
                  }}
                  gap="xs"
                >
                  <Text variant="headline">{selectedStudent.allergies}</Text>
                  <Text color="mutedText">
                    Informacao sensivel apresentada com destaque para apoiar a rotina da equipe e a seguranca da crianca.
                  </Text>
                </Box>
              </Card>

              <View style={{ gap: theme.spacing.lg }}>
                <Card>
                  <SectionHeader
                    eyebrow="Familia"
                    title="Responsaveis"
                    description="Contatos principais da crianca para acompanhamento e rotina escolar."
                  />
                  <Box gap="sm">
                    {selectedStudent.guardians.map((guardian, index) => (
                      <Box
                        key={`${guardian.name}-${index}`}
                        radius="xl"
                        backgroundColor="background"
                        style={{
                          padding: theme.spacing.md,
                          flexDirection: "row",
                          alignItems: "center",
                          gap: theme.spacing.md,
                        }}
                      >
                        <Box
                          radius="pill"
                          style={{
                            width: 40,
                            height: 40,
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor:
                              index % 2 === 0
                                ? "rgba(111,247,246,0.36)"
                                : "rgba(255,218,214,0.5)",
                          }}
                        >
                          <Ionicons
                            name="person"
                            size={20}
                            color={
                              index % 2 === 0
                                ? theme.colors.secondary
                                : theme.colors.primary
                            }
                          />
                        </Box>
                        <Box gap="xs" style={{ flex: 1 }}>
                          <Text variant="label">{guardian.name}</Text>
                          <Text color="mutedText">
                            {guardian.relation} • {guardian.phone}
                          </Text>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Card>

                <Card>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: theme.spacing.md,
                    }}
                  >
                    <SectionHeader
                      eyebrow="Acesso"
                      title="Autorizacao de saida"
                      description="Pessoas e servicos autorizados a retirar a crianca."
                    />
                    <Text variant="label" color="secondary">
                      Gerenciar
                    </Text>
                  </View>
                  <Box gap="sm">
                    {selectedStudent.authorizedPickupContacts.map((contact, index) => (
                      <Box
                        key={`${contact.name}-${index}`}
                        radius="xl"
                        backgroundColor="surface"
                        borderColor="border"
                        borderWidth={1}
                        style={{
                          padding: theme.spacing.md,
                          flexDirection: "row",
                          alignItems: "center",
                          gap: theme.spacing.md,
                        }}
                      >
                        <Box
                          radius="xl"
                          style={{
                            width: 48,
                            height: 48,
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(111,247,246,0.22)",
                          }}
                        >
                          <Ionicons
                            name={
                              contact.type === "transport" ? "car" : "people"
                            }
                            size={22}
                            color={theme.colors.secondary}
                          />
                        </Box>
                        <Box gap="xs" style={{ flex: 1 }}>
                          <Text variant="label">{contact.name}</Text>
                          <Text color="mutedText">{contact.relation}</Text>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Card>
              </View>

              <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
                <ActionStrip
                  title="Documentacao"
                  description={selectedStudent.documentsSummary}
                  icon="document-text"
                />
              </View>
              <View style={{ flexDirection: "row", gap: theme.spacing.md }}>
                <ActionStrip
                  title="Historico academico"
                  description={selectedStudent.academicSummary}
                  tone="secondary"
                  icon="book"
                />
              </View>
            </View>

            <SectionHeader
              eyebrow="Cadastros"
              title="Linha de perfis"
              description="Toque em um perfil para atualizar o contexto principal da tela."
            />

            {filteredItems.map((item) => (
              <Card
                key={item.id}
                onPress={() => setSelectedStudentId(item.id)}
                active={selectedStudent.id === item.id}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
                  <Box
                    radius="pill"
                    style={{
                      width: 56,
                      height: 56,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor:
                        item.avatarAccent === "blue"
                          ? "rgba(111,247,246,0.36)"
                          : "rgba(255,224,135,0.58)",
                    }}
                  >
                    <Ionicons name="happy" size={26} color={theme.colors.primary} />
                  </Box>
                  <Box gap="xs" style={{ flex: 1 }}>
                    <Text variant="headline">{item.name}</Text>
                    <Text color="mutedText">
                      {item.classroom} • {item.age} anos • {item.guardianName}
                    </Text>
                  </Box>
                </View>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
