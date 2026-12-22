import { createContext, useContext } from "react";
import type { useAppState } from "./useAppState";
export const AppContext = createContext<ReturnType<typeof useAppState> | null>(
  null,
);
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("AppProvider is required");
  return context;
}
