import { ScrollView } from "react-native";
import {
  Box,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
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

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.lg,
        }}
      >
        <Box gap="xs">
          <Text variant="display">Perfil da crianca</Text>
          <Text color="mutedText">
            Estrutura inicial para consolidar dados da crianca e da familia.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando perfis..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void reload()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Nenhum perfil encontrado"
            description="Os perfis das criancas aparecerao aqui quando estiverem disponiveis."
          />
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <Text variant="headline">{item.name}</Text>
              <Box gap="xs">
                <Text color="mutedText">Idade: {item.age} anos</Text>
                <Text color="mutedText">Turma: {item.classroom}</Text>
                <Text color="mutedText">Responsavel: {item.guardianName}</Text>
              </Box>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}
