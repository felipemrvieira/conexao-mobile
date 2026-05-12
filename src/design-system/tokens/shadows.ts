import { Platform } from "react-native";

export const shadows = {
  card:
    Platform.select({
      ios: {
        shadowColor: "#4B2C76",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        elevation: 3,
      },
      default: {},
    }) ?? {},
  topBar:
    Platform.select({
      ios: {
        shadowColor: "#63448F",
        shadowOpacity: 0.16,
        shadowRadius: 28,
        shadowOffset: { width: 0, height: 16 },
      },
      android: {
        elevation: 18,
      },
      default: {},
    }) ?? {},
} as const;
