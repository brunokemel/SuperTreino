import type { Profile } from "../state/Account";

type Training = Pick<
  Profile,
  | "exercises"
  | "plan"
  | "prescriptions"
  | "workoutTitles"
  | "trainingPreferences"
>;

export function trainingContext(app: Training, day: number) {
  const numbers = new Map(app.exercises.map((e, i) => [e.id, i + 1]));
  return {
    day,
    preferences: app.trainingPreferences,
    catalog: app.exercises.map((e) => [e.name, e.group, e.equipment]),
    week: app.plan.map((ids, d) => [
      app.workoutTitles[d],
      ids.map((id) => {
        const number = numbers.get(id)!;
        const e = app.exercises[number - 1];
        const changes = app.prescriptions[d + ":" + id];
        return [number, changes?.sets ?? e.sets, changes?.reps ?? e.reps];
      }),
    ]),
  };
}

export type Suggested = {
  id: number;
  name: string;
  sets: number;
  reps: string;
};

export function replaceDay(
  app: Training,
  day: number,
  title: string,
  items: Suggested[],
) {
  if (
    !items.length ||
    !app.plan[day] ||
    items.some(
      (item) =>
        !app.exercises.some((e) => e.id === item.id && e.name === item.name),
    )
  )
    throw Error("Catálogo alterado");
  const prescriptions = Object.fromEntries(
    Object.entries(app.prescriptions).filter(
      ([key]) => !key.startsWith(day + ":"),
    ),
  );
  for (const { id, sets, reps } of items)
    prescriptions[day + ":" + id] = { sets, reps };
  return {
    prescriptions,
    plan: app.plan.map((ids, d) => (d === day ? items.map((e) => e.id) : ids)),
    workoutTitles: app.workoutTitles.map((old, d) => (d === day ? title : old)),
  };
}
