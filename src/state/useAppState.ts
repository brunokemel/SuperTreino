import type { Exercise } from "../types";
import { AccountContext } from "./Account";
import { useProfileSync } from "../hooks/useProfileSync";
import { useContext, useEffect, useState } from "react";
import {
  initialExercises,
  days,
  defaultPlan,
  defaultReminders,
  weekday,
  withMedia,
} from "../data/workouts";
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function useAppState() {
  const account = useContext(AccountContext);
  const [page, setPage] = useState("Visão geral");
  if (!account) throw Error("Sessão obrigatória");
  const { dados, login: profileId } = account;
  const [name, setName] = useState(dados?.name ?? account.initialName);
  const [variants, setVariants] = useState<Record<string, number>>(
    dados?.color != null ? { [profileId]: dados.color } : {},
  );
  const [storedExercises, setExercises] = useState(
    dados?.exercises ?? initialExercises,
  );
  const exercises = storedExercises.map(withMedia);
  const [plan, setPlan] = useState(dados?.plan ?? defaultPlan);
  const [trainingPreferences, setTrainingPreferences] = useState(
    dados?.trainingPreferences,
  );
  const [workoutTitles, setWorkoutTitles] = useState(
    dados?.workoutTitles ?? days.map((d) => d.title),
  );
  const [prescriptions, setPrescriptions] = useState<
    import("./Account").Profile["prescriptions"]
  >(dados?.prescriptions ?? {});
  const [reminders, setReminders] = useState(
    dados?.reminders ?? defaultReminders,
  );
  const [history, setHistory] = useState<
    import("./Account").Profile["history"]
  >(dados?.history ?? []);
  const sync = useProfileSync(account, {
    trainingPreferences,
    name,
    color: variants[profileId] ?? null,
    plan,
    exercises: storedExercises,
    workoutTitles,
    prescriptions,
    reminders,
    history,
  });
  const [day, setDay] = useState(() => {
    const today = weekday();
    return today < days.length ? today : 0;
  });
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<
    | "login"
    | "exercise"
    | "reminder"
    | "workout"
    | "edit"
    | "groups"
    | "share"
    | "inbox"
    | "help"
    | null
  >(null);
  const [mobile, setMobile] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);
  const [notice, setNotice] = useState("");
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (modal !== "workout") return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [modal]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const time = now.toTimeString().slice(0, 5);
      reminders
        .filter((r) => r.active && r.time === time)
        .forEach((r) => {
          const key = `st-notified-${account.id}-${r.id}-${now.toDateString()}`;
          if (!sessionStorage.getItem(key)) {
            setNotice(r.text);
            if (
              "Notification" in window &&
              Notification.permission === "granted"
            )
              new Notification("Super Treinos", { body: r.text });
            sessionStorage.setItem(key, "1");
          }
        });
    }, 15000);
    return () => clearInterval(timer);
  }, [reminders]);
  const exercisesForDay = (selected: number) =>
    plan[selected]
      .map((id) => exercises.find((e) => e.id === id))
      .filter((e): e is Exercise => !!e)
      .map((exercise) => ({
        ...exercise,
        ...prescriptions[`${selected}:${exercise.id}`],
      }));
  const todayExercises = exercisesForDay(day);
  const shown = exercises.filter(
    (e) =>
      (filter === "Todos" || e.group === filter) &&
      normalize(
        [
          e.name,
          e.group,
          e.equipment,
          e.source?.split("/").at(-2)?.replaceAll("-", " "),
        ].join(" "),
      ).includes(normalize(query.trim())),
  );
  const navigate = (value: string) => {
    setPage(value);
    setMobile(false);
    setQuery("");
  };
  const finish = () => {
    setHistory([...history, { date: new Date().toISOString(), day }]);
    setModal(null);
    setNotice("Treino concluído. Mais um passo na sua evolução!");
  };

  return {
    account,
    trainingPreferences,
    setTrainingPreferences,
    sync,
    page,
    setPage,
    name,
    setName,
    profileId,

    variants,
    setVariants,
    exercises,
    storedExercises,
    setExercises,
    plan,
    setPlan,
    workoutTitles,
    setWorkoutTitles,
    prescriptions,
    setPrescriptions,
    reminders,
    setReminders,
    history,
    setHistory,
    day,
    setDay,
    filter,
    setFilter,
    query,
    setQuery,
    modal,
    setModal,
    mobile,
    setMobile,
    editingExercise,
    setEditingExercise,
    completed,
    setCompleted,
    notice,
    setNotice,
    seconds,
    setSeconds,
    todayExercises,
    exercisesForDay,
    shown,
    navigate,
    finish,
  };
}
