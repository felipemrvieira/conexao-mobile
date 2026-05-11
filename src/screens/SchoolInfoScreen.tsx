import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { currentTenant } from "../config/tenant/currentTenant";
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
import { getSchoolInfo } from "../services/schoolInfo.service";
import type { SchoolInfo } from "../types/models";

export function SchoolInfoScreen() {
  const theme = useTheme();
  const [info, setInfo] = useState<SchoolInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const response = await getSchoolInfo();
      setInfo(response);
    } catch {
      setError("Nao foi possivel carregar as informacoes da escola.");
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
        const response = await getSchoolInfo();

        if (isMounted) {
          setInfo(response);
        }
      } catch {
        if (isMounted) {
          setError("Nao foi possivel carregar as informacoes da escola.");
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
          <Text variant="display">Central da escola</Text>
          <Text color="mutedText">
            Informacoes institucionais basicas de {currentTenant.schoolName}.
          </Text>
        </Box>

        {loading ? (
          <LoadingState message="Carregando informacoes da escola..." />
        ) : error ? (
          <ErrorState
            title="Falha ao carregar"
            description={error}
            onRetry={() => void load()}
          />
        ) : info ? (
          <Card>
            <Text variant="headline">{currentTenant.schoolName}</Text>
            <Box gap="xs">
              <Text color="mutedText">Endereco: {info.address}</Text>
              <Text color="mutedText">Telefone: {info.contactPhone}</Text>
              <Text color="mutedText">E-mail: {info.contactEmail}</Text>
              <Text color="mutedText">Horario: {info.officeHours}</Text>
              <Text color="mutedText">{info.notes}</Text>
            </Box>
          </Card>
        ) : (
          <EmptyState
            title="Nenhuma informacao disponivel"
            description="A central da escola exibira os dados institucionais quando estiverem configurados."
          />
        )}
      </ScrollView>
    </Screen>
  );
}
