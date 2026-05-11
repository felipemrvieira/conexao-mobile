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
} as const;
