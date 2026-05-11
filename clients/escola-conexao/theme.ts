import type { ClientThemeDefinition } from "../types";

export const escolaConexaoTheme: ClientThemeDefinition = {
  colorModes: {
    light: {
      primary: "#4B2C76",
      secondary: "#006A6A",
      background: "#FEF7FF",
      surface: "#F9F1F9",
      text: "#1D1B20",
      mutedText: "#4A4550",
      border: "#D7BAFF",
    },
  },
  typography: {
    displayFontFamily: "System",
    bodyFontFamily: "System",
  },
  copy: {
    welcomeEyebrow: "Brand preview",
    welcomeMessage:
      "Tema, nome e assets podem variar por cliente sem duplicar a estrutura principal do app.",
  },
};
