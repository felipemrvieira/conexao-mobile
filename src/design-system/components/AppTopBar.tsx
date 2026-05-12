import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Box } from "./Box";
import { Text } from "./Text";
import { useTheme } from "../theme";

type AppTopBarProps = {
  title?: string;
  subtitle?: string;
  variant?: "home" | "detail";
  canGoBack?: boolean;
  onBackPress?: () => void;
};

export function AppTopBar({
  title,
  subtitle,
  variant = "detail",
  canGoBack = false,
  onBackPress,
}: AppTopBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const isHome = variant === "home";

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        paddingTop: insets.top + theme.spacing.sm,
        paddingHorizontal: theme.spacing.xl,
        paddingBottom: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(99, 68, 143, 0.08)",
      }}
    >
      <View
        style={{
          minHeight: isHome ? 40 : 52,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: theme.spacing.md,
        }}
      >
        {isHome ? (
          <>
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                gap: theme.spacing.sm,
              }}
            >
              <Box
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1,
                  borderColor: "rgba(99, 68, 143, 0.14)",
                }}
              >
                <Image
                  source={theme.tenant.icon}
                  resizeMode="cover"
                  style={{ width: 36, height: 36 }}
                  accessibilityLabel={`${theme.tenant.schoolName} icone`}
                />
              </Box>
              <Text
                variant="headline"
                numberOfLines={1}
                style={{
                  flex: 1,
                  fontSize: 18,
                  lineHeight: 26,
                  color: theme.colors.primary,
                }}
              >
                {theme.tenant.schoolName}
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notificacoes"
              style={({ pressed }) => ({
                opacity: pressed ? 0.72 : 1,
                transform: [{ scale: pressed ? 0.94 : 1 }],
              })}
            >
              <Ionicons
                name="notifications-outline"
                size={22}
                color={theme.colors.primary}
              />
            </Pressable>
          </>
        ) : (
          <>
            {canGoBack ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Voltar"
                onPress={onBackPress}
              >
                {({ pressed }) => (
                  <Box
                    radius="pill"
                    style={{
                      width: 40,
                      height: 40,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#ffffff",
                      borderWidth: 1,
                      borderColor: "rgba(99, 68, 143, 0.14)",
                      opacity: pressed ? 0.72 : 1,
                    }}
                  >
                    <Ionicons
                      name="chevron-back"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </Box>
                )}
              </Pressable>
            ) : (
              <View
                style={{
                  width: 40,
                }}
              />
            )}

            <View style={{ flex: 1, gap: 2 }}>
              {title ? (
                <Text
                  variant="headline"
                  numberOfLines={1}
                  style={{ color: theme.colors.primary }}
                >
                  {title}
                </Text>
              ) : null}
              <Text variant="label" color="mutedText" numberOfLines={1}>
                {subtitle ?? theme.tenant.schoolName}
              </Text>
            </View>

            <View style={{ width: 40 }} />
          </>
        )}
      </View>
    </View>
  );
}
