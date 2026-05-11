import { createContext, useContext } from "react";
import type { PropsWithChildren } from "react";
import { currentTenant } from "../../config/tenant/currentTenant";
import { createTheme } from "./createTheme";
import type { AppTheme } from "./theme.types";

const theme = createTheme(currentTenant);
const ThemeContext = createContext<AppTheme>(theme);

export function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
