import { AccountContext } from "./Account";
import { useProfileSync } from "../hooks/useProfileSync";
import { useContext, useEffect, useState } from "react";
import { useSaved } from "../hooks/useSaved";
import { initialExercises, days } from "../data/workouts";
import type { Exercise, Reminder } from "../types";
function upgradeCatalog(saved: Exercise[]) {
  if (saved === initialExercises) return saved;
  try {
    if (localStorage.getItem("st-catalog-version") === "2") {
      return saved.map((exercise) => {
        const original = initialExercises.find(
          (item) => item.id === exercise.id,
        );
        return original &&
          exercise.demo === original.demo &&
          exercise.image.includes("strengthlog.com/")
          ? { ...exercise, image: original.image }
          : exercise;
      });
    }
  } catch {
    return saved;
  }
  const existing = saved.map((e) => {
    const original = initialExercises.find(
      (item) => item.id === e.id && item.name === e.name,
    );
    return original ? { ...original, ...e, image: original.image } : e;
  });
  return [
    ...existing,
    ...initialExercises.filter(
      (e) => e.id > 10 && !saved.some((item) => item.id === e.id),
    ),
  ];
}
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function useAppState() {
  const account = useContext(AccountContext);
  const [page, setPage] = useState("Visão geral");
  const [name, setName] = useSaved("st-name", "");
  const [profileId, setProfileId] = useSaved("st-profile-id", "");
  const [variants, setVariants] = useSaved<Record<string, number>>(
    "st-avatar-colors",
    {},
  );
  const [exercises, setExercises] = useSaved<Exercise[]>(
    "st-exercises",
    initialExercises,
    upgradeCatalog,
  );
  useEffect(() => {
    if (account) return;
    try {
      if (localStorage.getItem("st-exercises") === JSON.stringify(exercises))
        localStorage.setItem("st-catalog-version", "2");
    } catch {
      /* Storage can be disabled. */
    }
  }, [exercises, account]);
  const [plan, setPlan] = useSaved<number[][]>("st-plan", [
    [1, 2, 3, 4],
    [5],
    [6, 7],
    [8, 9],
    [10],
  ]);
  const [workoutTitles, setWorkoutTitles] = useSaved<string[]>(
    "st-workout-titles",
    days.map((day) => day.title),
  );
  const [prescriptions, setPrescriptions] = useSaved<
    Record<string, { sets?: number; reps?: string }>
  >("st-prescriptions", {});
  const [reminders, setReminders] = useSaved<Reminder[]>("st-reminders", [
    {
      id: 1,
      text: "Hora de treinar. Bora pra cima!",
      time: "18:00",
      active: true,
    },
    {
      id: 2,
      text: "Preparar a mochila de treino",
      time: "17:30",
      active: false,
    },
  ]);
  const [history, setHistory] = useSaved<{ date: string; day: number }[]>(
    "st-history",
    [],
  );
  const sync = useProfileSync(account, {
    name,
    color: variants[profileId] ?? null,
    plan,
    exercises,
    workoutTitles,
    prescriptions,
    reminders,
    history,
  });
  const [day, setDay] = useState(0);
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<
    | "login"
    | "exercise"
    | "reminder"
    | "workout"
    | "edit"
    | "friends"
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
          const key = `st-notified-${account?.id ?? "guest"}-${r.id}-${now.toDateString()}`;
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
  const todayExercises = plan[day]
    .map((id) => exercises.find((e) => e.id === id))
    .filter((e): e is Exercise => !!e)
    .map((exercise) => ({
      ...exercise,
      ...prescriptions[`${day}:${exercise.id}`],
    }));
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
    sync,
    page,
    setPage,
    name,
    setName,
    profileId,
    setProfileId,
    variants,
    setVariants,
    exercises,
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
    shown,
    navigate,
    finish,
  };
}
