import { AccountContext } from "../state/Account";
import { useContext, useEffect, useState } from "react";
function read<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}
export function useSaved<T>(
  key: string,
  fallback: T,
  migrate?: (saved: T) => T,
) {
  const account = useContext(AccountContext);
  const [value, setValue] = useState<T>(() => {
    if (account) {
      const d = account.dados;
      const fields: Record<string, unknown> = {
        "st-name": d?.name ?? account.initialName,
        "st-profile-id": account.email,
        "st-avatar-colors":
          d?.color != null ? { [account.email]: d.color } : {},
        "st-exercises": d?.exercises,
        "st-plan": d?.plan,
        "st-workout-titles": d?.workoutTitles,
        "st-prescriptions": d?.prescriptions,
        "st-reminders": d?.reminders,
        "st-history": d?.history,
      };
      return (fields[key] ?? fallback) as T;
    }
    const saved = read(key, fallback);
    return migrate ? migrate(saved) : saved;
  });
  useEffect(() => {
    if (account) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Keep the application usable when storage is unavailable. */
    }
  }, [key, value, account]);
  return [value, setValue] as const;
}
