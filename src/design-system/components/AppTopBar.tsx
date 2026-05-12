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
  const topBarTitleStyle = {
    color: theme.colors.primary,
    fontSize: 24,
    lineHeight: 32,
  };
  const topBarSubtitleStyle = {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.14,
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        paddingTop: insets.top + theme.spacing.sm,
        paddingHorizontal: theme.spacing.xl,
        paddingBottom: theme.spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(99, 68, 143, 0.04)",
        ...theme.shadows.topBar,
      }}
    >
      <View
        style={{
          minHeight: 80,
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
                  width: 70,
                  height: 70,
                  borderRadius: 21,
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
                  style={{ width: 42, height: 42 }}
                  accessibilityLabel={`${theme.tenant.schoolName} icone`}
                />
              </Box>
              <Text
                variant="headline"
                weight="600"
                numberOfLines={1}
                style={[{ flex: 1 }, topBarTitleStyle]}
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
                size={24}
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
                      width: 44,
                      height: 44,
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
                      size={22}
                      color={theme.colors.primary}
                    />
                  </Box>
                )}
              </Pressable>
            ) : (
              <View
                style={{
                  width: 44,
                }}
              />
            )}

            <View style={{ flex: 1, gap: 2 }}>
              {title ? (
                <Text
                  variant="headline"
                  weight="600"
                  numberOfLines={1}
                  style={topBarTitleStyle}
                >
                  {title}
                </Text>
              ) : null}
              <Text
                variant="label"
                color="mutedText"
                numberOfLines={1}
                style={topBarSubtitleStyle}
              >
                {subtitle ?? theme.tenant.schoolName}
              </Text>
            </View>

            <View style={{ width: 44 }} />
          </>
        )}
      </View>
    </View>
  );
}
