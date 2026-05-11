import { useEffect, useState } from "react";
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
import { getStudents } from "../services/students.service";
import type { StudentProfile } from "../types/models";

export function StudentProfileScreen() {
  const theme = useTheme();
  const [items, setItems] = useState<StudentProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const students = await getStudents();
      setItems(students);
    } catch {
      setError("Nao foi possivel carregar os perfis no momento.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;

    async function loadScreen() {
      setLoading(true);
      setError(null);

      try {
        const students = await getStudents();

        if (isMounted) {
          setItems(students);
        }
      } catch {
        if (isMounted) {
          setError("Nao foi possivel carregar os perfis no momento.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadScreen();

    return () => {
      isMounted = false;
    };
  }, []);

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
            onRetry={() => void load()}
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
