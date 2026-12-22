import { useEffect, useState } from "react";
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
  const [value, setValue] = useState<T>(() => {
    const saved = read(key, fallback);
    return migrate ? migrate(saved) : saved;
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Keep the application usable when storage is unavailable. */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
