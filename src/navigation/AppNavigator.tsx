import Ionicons from "@expo/vector-icons/Ionicons";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppTopBar } from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { AnnouncementsScreen } from "../screens/AnnouncementsScreen";
import { CalendarScreen } from "../screens/CalendarScreen";
import { DailyReportsScreen } from "../screens/DailyReportsScreen";
import { GalleryScreen } from "../screens/GalleryScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { PedagogicalActivitiesScreen } from "../screens/PedagogicalActivitiesScreen";
import { SchoolInfoScreen } from "../screens/SchoolInfoScreen";
import { StudentProfileScreen } from "../screens/StudentProfileScreen";
import type {
  HomeStackParamList,
  RootTabParamList,
  SchoolStackParamList,
} from "./types";

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const AnnouncementsStack = createNativeStackNavigator<{
  Announcements: undefined;
}>();
const CalendarStack = createNativeStackNavigator<{ Calendar: undefined }>();
const DailyReportsStack = createNativeStackNavigator<{
  DailyReports: undefined;
}>();
const SchoolStack = createNativeStackNavigator<SchoolStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

function tabMetaForRoute(routeName: keyof RootTabParamList) {
  if (routeName === "Inicio") {
    return {
      label: "Inicio",
      icon: "home",
      iconOutline: "home-outline",
    } as const;
  }

  if (routeName === "Avisos") {
    return {
      label: "Avisos",
      icon: "megaphone",
      iconOutline: "megaphone-outline",
    } as const;
  }

  if (routeName === "Agenda") {
    return {
      label: "Agenda",
      icon: "calendar",
      iconOutline: "calendar-outline",
    } as const;
  }

  if (routeName === "Rotina") {
    return {
      label: "Rotina",
      icon: "document-text",
      iconOutline: "document-text-outline",
    } as const;
  }

  return {
    label: "Escola",
    icon: "school",
    iconOutline: "school-outline",
  } as const;
}

function AppTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        shadowColor: "#63448f",
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.08,
        shadowRadius: 40,
        elevation: 24,
      }}
    >
      <View
        style={{
          backgroundColor: theme.colors.background,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          overflow: "hidden",
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 10) + 8,
          paddingHorizontal: 16,
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const meta = tabMetaForRoute(route.name as keyof RootTabParamList);
          const { options } = descriptors[route.key];

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={({ pressed }) => ({
                opacity: pressed ? 0.84 : 1,
                transform: [{ scale: pressed ? 0.9 : 1 }],
              })}
            >
              <View
                style={{
                  minWidth: 64,
                  paddingHorizontal: 16,
                  paddingVertical: 4,
                  borderRadius: 999,
                  overflow: "hidden",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: isFocused ? "#4b2c76" : "transparent",
                }}
              >
                <Ionicons
                  name={isFocused ? meta.icon : meta.iconOutline}
                  size={20}
                  color={
                    // on-primary-container (#ba98ea) over dark pill; outline (#7b7581) when inactive
                    isFocused ? "#ba98ea" : "#7b7581"
                  }
                />
                <Text
                  style={{
                    marginTop: 2,
                    color: isFocused ? "#ba98ea" : "#7b7581",
                    fontSize: 11,
                    lineHeight: 16,
                    fontWeight: "700",
                    fontFamily: theme.typography.families.body,
                  }}
                >
                  {meta.label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function getHeaderMeta(routeName: string) {
  if (routeName === "Home") {
    return {
      title: "Inicio",
      subtitle: "Fundacao white-label para escolas",
      contextLabel: "App",
    };
  }

  if (routeName === "Announcements") {
    return {
      title: "Comunicados",
      subtitle: "Avisos e recados da escola",
      contextLabel: "Avisos",
    };
  }

  if (routeName === "Calendar") {
    return {
      title: "Agenda",
      subtitle: "Eventos e compromissos",
      contextLabel: "Agenda",
    };
  }

  if (routeName === "DailyReports") {
    return {
      title: "Rotina diaria",
      subtitle: "Registros do dia da crianca",
      contextLabel: "Rotina",
    };
  }

  if (routeName === "PedagogicalActivities") {
    return {
      title: "Atividades pedagogicas",
      subtitle: "Planejamento e evidencias",
      contextLabel: "Escola",
    };
  }

  if (routeName === "Gallery") {
    return {
      title: "Galeria",
      subtitle: "Registros visuais da escola",
      contextLabel: "Escola",
    };
  }

  if (routeName === "StudentProfile") {
    return {
      title: "Perfil da crianca",
      subtitle: "Cadastro e acompanhamento",
      contextLabel: "Escola",
    };
  }

  return {
    title: "Central da escola",
    subtitle: "Informacoes institucionais",
    contextLabel: "Escola",
  };
}

function getSharedStackScreenOptions(theme: ReturnType<typeof useTheme>) {
  return {
    header: ({
      navigation,
      route,
      back,
    }: {
      navigation: { goBack: () => void };
      route: { name: string };
      back?: unknown;
    }) => {
      const meta = getHeaderMeta(route.name);

      return (
        <AppTopBar
          title={meta.title}
          subtitle={meta.subtitle}
          contextLabel={meta.contextLabel}
          canGoBack={Boolean(back)}
          onBackPress={navigation.goBack}
        />
      );
    },
    contentStyle: { backgroundColor: theme.colors.background },
  } as const;
}

function HomeStackNavigator() {
  const theme = useTheme();

  return (
    <HomeStack.Navigator screenOptions={getSharedStackScreenOptions(theme)}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen
        name="Announcements"
        component={AnnouncementsScreen}
        options={{ title: "Comunicados" }}
      />
      <HomeStack.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{ title: "Agenda" }}
      />
      <HomeStack.Screen
        name="DailyReports"
        component={DailyReportsScreen}
        options={{ title: "Rotina diaria" }}
      />
      <HomeStack.Screen
        name="PedagogicalActivities"
        component={PedagogicalActivitiesScreen}
        options={{ title: "Atividades pedagogicas" }}
      />
    </HomeStack.Navigator>
  );
}

function AnnouncementsStackNavigator() {
  const theme = useTheme();

  return (
    <AnnouncementsStack.Navigator
      screenOptions={getSharedStackScreenOptions(theme)}
    >
      <AnnouncementsStack.Screen
        name="Announcements"
        component={AnnouncementsScreen}
      />
    </AnnouncementsStack.Navigator>
  );
}

function CalendarStackNavigator() {
  const theme = useTheme();

  return (
    <CalendarStack.Navigator screenOptions={getSharedStackScreenOptions(theme)}>
      <CalendarStack.Screen name="Calendar" component={CalendarScreen} />
    </CalendarStack.Navigator>
  );
}

function DailyReportsStackNavigator() {
  const theme = useTheme();

  return (
    <DailyReportsStack.Navigator
      screenOptions={getSharedStackScreenOptions(theme)}
    >
      <DailyReportsStack.Screen
        name="DailyReports"
        component={DailyReportsScreen}
      />
    </DailyReportsStack.Navigator>
  );
}

function SchoolStackNavigator() {
  const theme = useTheme();

  return (
    <SchoolStack.Navigator screenOptions={getSharedStackScreenOptions(theme)}>
      <SchoolStack.Screen
        name="PedagogicalActivities"
        component={PedagogicalActivitiesScreen}
      />
      <SchoolStack.Screen name="Gallery" component={GalleryScreen} />
      <SchoolStack.Screen
        name="StudentProfile"
        component={StudentProfileScreen}
      />
      <SchoolStack.Screen name="SchoolInfo" component={SchoolInfoScreen} />
    </SchoolStack.Navigator>
  );
}

export function AppNavigator() {
  const theme = useTheme();

  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: theme.colors.background,
          card: theme.colors.background,
          border: theme.colors.border,
          primary: theme.colors.primary,
          text: theme.colors.text,
          notification: theme.colors.secondary,
        },
      }}
    >
      <Tab.Navigator
        initialRouteName="Inicio"
        tabBar={(props) => <AppTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: "none" },
        }}
      >
        <Tab.Screen
          name="Inicio"
          component={HomeStackNavigator}
          options={{ title: "Inicio" }}
        />
        <Tab.Screen
          name="Avisos"
          component={AnnouncementsStackNavigator}
          options={{ title: "Avisos" }}
        />
        <Tab.Screen
          name="Agenda"
          component={CalendarStackNavigator}
          options={{ title: "Agenda" }}
        />
        <Tab.Screen
          name="Rotina"
          component={DailyReportsStackNavigator}
          options={{ title: "Rotina" }}
        />
        <Tab.Screen
          name="Escola"
          component={SchoolStackNavigator}
          options={{ title: "Escola" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
