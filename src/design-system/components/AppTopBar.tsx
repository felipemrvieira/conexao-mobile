import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Box } from "./Box";
import { Logo } from "./Logo";
import { Text } from "./Text";
import { useTheme } from "../theme";

type AppTopBarProps = {
  title: string;
  subtitle?: string;
  contextLabel?: string;
  canGoBack?: boolean;
  onBackPress?: () => void;
};

export function AppTopBar({
  title,
  subtitle,
  contextLabel,
  canGoBack = false,
  onBackPress,
}: AppTopBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Box
      backgroundColor="background"
      style={{
        paddingTop: insets.top + theme.spacing.sm,
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: theme.spacing.sm,
      }}
    >
      <Box
        backgroundColor="surface"
        radius="xl"
        borderColor="border"
        borderWidth={1}
        style={theme.shadows.card}
      >
        <View
          style={{
            minHeight: 74,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md,
            flexDirection: "row",
            alignItems: "center",
            gap: theme.spacing.md,
          }}
        >
          <View
            style={{
              width: 88,
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            {canGoBack ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Voltar"
                onPress={onBackPress}
              >
                {({ pressed }) => (
                  <Box
                    backgroundColor="background"
                    borderColor="border"
                    borderWidth={1}
                    radius="pill"
                    style={{
                      paddingHorizontal: theme.spacing.md,
                      paddingVertical: theme.spacing.sm,
                      opacity: pressed ? 0.72 : 1,
                    }}
                  >
                    <Text variant="headline" color="primary">
                      {"‹"}
                    </Text>
                  </Box>
                )}
              </Pressable>
            ) : (
              <Logo width={86} height={34} />
            )}
          </View>

          <View style={{ flex: 1, gap: 2, alignItems: "center" }}>
            <Text variant="headline" align="center">
              {title}
            </Text>
            <Text variant="label" color="mutedText" align="center">
              {subtitle ?? theme.tenant.schoolName}
            </Text>
          </View>

          <View
            style={{
              width: 88,
              justifyContent: "center",
              alignItems: "flex-end",
            }}
          >
            <Box
              backgroundColor="background"
              borderColor="border"
              borderWidth={1}
              radius="pill"
              style={{
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
              }}
            >
              <Text variant="label" color="secondary">
                {contextLabel ?? theme.tenant.appName}
              </Text>
            </Box>
          </View>
        </View>
      </Box>
    </Box>
  );
}
