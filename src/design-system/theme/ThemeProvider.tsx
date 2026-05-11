import { createContext, useContext } from "react";
import type { PropsWithChildren } from "react";
import { appTheme } from "../../config/client";
import type { AppTheme } from "./types";

const ThemeContext = createContext<AppTheme>(appTheme);

export function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <ThemeContext.Provider value={appTheme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
