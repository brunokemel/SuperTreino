import { AuthClient } from "@supabase/auth-js";
const {
  VITE_SUPABASE_URL: url,
  VITE_SUPABASE_ANON_KEY: key,
  VITE_API_URL: api,
} = import.meta.env;
export const auth =
  typeof window !== "undefined" && url && key && api
    ? new AuthClient({
        url: url.replace(/\/$/, "") + "/auth/v1",
        headers: { apikey: key },
        storageKey: "super-treinos-auth",
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      })
    : null;
