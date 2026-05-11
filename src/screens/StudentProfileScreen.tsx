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
import { getStudents } from "../services/students.service";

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
            eyebrow="Acompanhamento individual"
            title="Perfil da crianca"
            description="Estrutura inicial para consolidar dados da crianca, da turma e da familia."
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
          <Box style={{ flexDirection: "row", gap: theme.spacing.sm }}>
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
          </Box>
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
            <Card>
              <SectionHeader
                eyebrow="Perfil em destaque"
                title={selectedStudent.name}
                description="Resumo inicial para evoluir depois para historico, saude, documentos e desenvolvimento."
              />
              <InfoRow label="Idade" value={`${selectedStudent.age} anos`} />
              <InfoRow label="Nascimento" value={selectedStudent.birthDate} />
              <InfoRow label="Turma" value={selectedStudent.classroom} />
              <InfoRow label="Responsavel" value={selectedStudent.guardianName} />
              <InfoRow label="Vinculo" value={selectedStudent.guardianRelation} />
            </Card>

            <SectionHeader
              eyebrow="Cadastros"
              title="Linha de perfis"
              description="Base pronta para ganhar multiplas criancas, segmentos e consolidacao familiar."
            />

            {filteredItems.map((item) => (
              <Card
                key={item.id}
                onPress={() => setSelectedStudentId(item.id)}
                active={selectedStudent.id === item.id}
              >
                <Text variant="headline">{item.name}</Text>
                <InfoRow label="Idade" value={`${item.age} anos`} />
                <InfoRow label="Nascimento" value={item.birthDate} />
                <InfoRow label="Turma" value={item.classroom} />
                <InfoRow label="Responsavel" value={item.guardianName} />
                <InfoRow label="Vinculo" value={item.guardianRelation} />
                <InfoRow label="Alergias" value={item.allergies} />
                <InfoRow label="Saida autorizada" value={item.pickupContact} />
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
