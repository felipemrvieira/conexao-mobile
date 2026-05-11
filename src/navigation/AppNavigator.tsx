import Ionicons from "@expo/vector-icons/Ionicons";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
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
const AnnouncementsStack = createNativeStackNavigator<{ Announcements: undefined }>();
const CalendarStack = createNativeStackNavigator<{ Calendar: undefined }>();
const DailyReportsStack = createNativeStackNavigator<{ DailyReports: undefined }>();
const SchoolStack = createNativeStackNavigator<SchoolStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

function TabIcon({
  name,
  focused,
}: {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
}) {
  const theme = useTheme();

  return (
    <Ionicons
      name={name}
      size={22}
      color={focused ? theme.colors.primary : theme.colors.mutedText}
    />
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
    header: ({ navigation, route, back }: { navigation: { goBack: () => void }; route: { name: string }; back?: unknown }) => {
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
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
      />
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
    <AnnouncementsStack.Navigator screenOptions={getSharedStackScreenOptions(theme)}>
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
      <CalendarStack.Screen
        name="Calendar"
        component={CalendarScreen}
      />
    </CalendarStack.Navigator>
  );
}

function DailyReportsStackNavigator() {
  const theme = useTheme();

  return (
    <DailyReportsStack.Navigator screenOptions={getSharedStackScreenOptions(theme)}>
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
      <SchoolStack.Screen
        name="Gallery"
        component={GalleryScreen}
      />
      <SchoolStack.Screen
        name="StudentProfile"
        component={StudentProfileScreen}
      />
      <SchoolStack.Screen
        name="SchoolInfo"
        component={SchoolInfoScreen}
      />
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
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.background,
            borderTopColor: theme.colors.border,
            height: 76,
            paddingTop: 8,
            paddingBottom: 12,
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.mutedText,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
          },
          tabBarIconStyle: {
            marginTop: 2,
          },
          tabBarItemStyle: {
            borderRadius: theme.radius.lg,
            marginHorizontal: 4,
            marginVertical: 6,
          },
        }}
      >
        <Tab.Screen
          name="Inicio"
          component={HomeStackNavigator}
          options={{
            title: "Inicio",
            tabBarIcon: ({ focused }) => (
              <TabIcon name={focused ? "home" : "home-outline"} focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Avisos"
          component={AnnouncementsStackNavigator}
          options={{
            title: "Avisos",
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "megaphone" : "megaphone-outline"}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Agenda"
          component={CalendarStackNavigator}
          options={{
            title: "Agenda",
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "calendar" : "calendar-outline"}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Rotina"
          component={DailyReportsStackNavigator}
          options={{
            title: "Rotina",
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "time" : "time-outline"}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Escola"
          component={SchoolStackNavigator}
          options={{
            title: "Escola",
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "school" : "school-outline"}
                focused={focused}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
