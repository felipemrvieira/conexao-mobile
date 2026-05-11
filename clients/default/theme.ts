import type { ClientThemeDefinition } from "../types";

export const defaultTheme: ClientThemeDefinition = {
  colorModes: {
    light: {
      primary: "#4B2C76",
      secondary: "#006A6A",
      background: "#FEF7FF",
      surface: "#F3ECF3",
      text: "#1D1B20",
      mutedText: "#4A4550",
      border: "#CCC3D1",
    },
  },
  typography: {
    displayFontFamily: "System",
    bodyFontFamily: "System",
  },
  copy: {
    welcomeEyebrow: "White-label foundation",
    welcomeMessage:
      "Estrutura inicial pronta para receber features reais sem acoplar produto ou cliente.",
  },
};
