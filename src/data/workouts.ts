import type { Exercise, Reminder } from "../types";
import { base } from "../services/api";
type Day = { short: string; name: string; title: string; groups: string[] };
type Catalog = {
  exercises: Exercise[];
  days: Day[];
  plan: number[][];
  reminders: Reminder[];
};
// O calendário local começa em domingo, a divisão de treinos começa em segunda.
export function weekday(date = new Date()) {
  return (date.getDay() + 6) % 7;
}
export let initialExercises: Exercise[] = [];
export let groups: string[] = [];
export let days: Day[] = [];
export let defaultPlan: number[][] = [];
export let defaultReminders: Reminder[] = [];
export const gym = base + "/midia/academia.jpg";
// Carrega antes de montar os componentes que leem os padrões do catálogo.
export function setCatalog(data: Catalog) {
  if (
    !data.exercises?.length ||
    data.days?.length !== 5 ||
    data.plan?.length !== 5 ||
    !Array.isArray(data.reminders)
  )
    throw Error("Catálogo inválido");
  initialExercises = data.exercises;
  groups = [...new Set(initialExercises.map((e) => e.group))];
  days = data.days;
  defaultPlan = data.plan;
  defaultReminders = data.reminders;
}
// Também corrige URLs antigas salvas antes da mudança da API.
export function withMedia(exercise: Exercise): Exercise {
  const original = initialExercises.find((e) => e.id === exercise.id);
  return {
    ...exercise,
    image: original?.image ?? gym,
    demo: original?.demo ? base + original.demo : undefined,
    source: original?.source,
  };
}
export type { Catalog };
