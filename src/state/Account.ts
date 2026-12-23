import { createContext } from "react";
import type { Exercise, Reminder } from "../types";
export type Profile = {
  trainingPreferences?: { goal: string; level: string; minutes: number };
  name: string;
  color: number | null;
  exercises: Exercise[];
  plan: number[][];
  workoutTitles: string[];
  prescriptions: Record<string, { sets?: number; reps?: string }>;
  reminders: Reminder[];
  history: { date: string; day: number }[];
};
export type Account = {
  id: string;
  login: string;
  token: string;
  initialName: string;
  versao: number;
  dados: Profile | null;
};
export const AccountContext = createContext<Account | null>(null);
