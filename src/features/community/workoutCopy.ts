import type { Exercise } from "../../types";
import type { Profile } from "../../state/Account";
import { gym, initialExercises, days } from "../../data/workouts";

type SharedExercise = Omit<Exercise, "image" | "demo" | "source">;
export type SharedWorkout = { title: string; exercises: SharedExercise[] };

export function snapshot(title: string, exercises: Exercise[]): SharedWorkout {
  return {
    title,
    exercises: exercises.map(({ id, name, group, equipment, sets, reps }) => ({
      id,
      name,
      group,
      equipment,
      sets,
      reps,
    })),
  };
}

type Schedule = Pick<
  Profile,
  "exercises" | "plan" | "prescriptions" | "workoutTitles"
>;

export function importWorkout(
  current: Schedule,
  day: number,
  workout: SharedWorkout,
): Schedule {
  const exercises = [...current.exercises];
  const prescriptions = Object.fromEntries(
    Object.entries(current.prescriptions).filter(
      ([key]) => !key.startsWith(day + ":"),
    ),
  );
  const ids: number[] = [];
  let next = Date.now();
  for (const item of workout.exercises) {
    // IDs personalizados podem pertencer a exercícios diferentes em cada perfil.
    const matches = (e: Exercise) =>
      e.name === item.name &&
      e.group === item.group &&
      e.equipment === item.equipment;
    let local =
      exercises.find(
        (e) => e.id === item.id && matches(e) && !ids.includes(e.id),
      ) ?? exercises.find((e) => matches(e) && !ids.includes(e.id));
    if (!local) {
      const original = initialExercises.find(
        (e) => e.id === item.id && matches(e),
      );
      while (
        exercises.some((e) => e.id === next) ||
        initialExercises.some((e) => e.id === next)
      )
        next++;
      local =
        original && !exercises.some((e) => e.id === original.id)
          ? original
          : { ...item, id: next++, image: gym };
      exercises.push(local);
    }
    ids.push(local.id);
    prescriptions[day + ":" + local.id] = { sets: item.sets, reps: item.reps };
  }
  return {
    exercises,
    prescriptions,
    plan: current.plan.map((row, i) => (i === day ? ids : row)),
    workoutTitles: current.workoutTitles.map((title, i) =>
      i === day ? workout.title : title,
    ),
  };
}

export type SharedWeek = Partial<Record<number, SharedWorkout>>;

// Acumula o catálogo a cada dia e salva a semana inteira numa única revisão.
export function importWeek(current: Schedule, week: SharedWeek) {
  return days.reduce((schedule, _, i) => {
    const workout = week[i];
    return workout ? importWorkout(schedule, i, workout) : schedule;
  }, current);
}
