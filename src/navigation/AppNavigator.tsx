import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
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
const SchoolStack = createNativeStackNavigator<SchoolStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

function getSharedStackScreenOptions(theme: ReturnType<typeof useTheme>) {
  return {
    headerStyle: {
      backgroundColor: theme.colors.background,
    },
    headerShadowVisible: false,
    headerTintColor: theme.colors.text,
    headerTitleStyle: {
      color: theme.colors.text,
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
        options={{ headerShown: false }}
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

function SchoolStackNavigator() {
  const theme = useTheme();

  return (
    <SchoolStack.Navigator screenOptions={getSharedStackScreenOptions(theme)}>
      <SchoolStack.Screen
        name="Gallery"
        component={GalleryScreen}
        options={{ title: "Galeria" }}
      />
      <SchoolStack.Screen
        name="StudentProfile"
        component={StudentProfileScreen}
        options={{ title: "Perfil da crianca" }}
      />
      <SchoolStack.Screen
        name="SchoolInfo"
        component={SchoolInfoScreen}
        options={{ title: "Central da escola" }}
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
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.background,
            borderTopColor: theme.colors.border,
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.mutedText,
          tabBarLabelStyle: {
            color: theme.colors.text,
          },
        }}
      >
        <Tab.Screen
          name="Inicio"
          component={HomeStackNavigator}
          options={{ title: "Inicio" }}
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
