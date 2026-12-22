import type { Catalog } from "../data/workouts";
import { request, sessionKey, type ProfileResponse } from "./api";
export async function login(login: string, password: string) {
  const result = await request<{
    token: string;
    perfil?: ProfileResponse;
    catalogo?: Catalog;
  }>("/login", "POST", {
    login,
    password,
    inicio: true,
  });
  if (!result.token) throw Error("Sessão inválida");
  sessionStorage.setItem(sessionKey, result.token);
  return result;
}
export async function logout() {
  const token = sessionStorage.getItem(sessionKey);
  sessionStorage.removeItem(sessionKey);
  try {
    if (token) await request("/logout", "POST", undefined, token);
  } catch {
    /* A sessão local já foi encerrada mesmo sem rede. */
  } finally {
    window.location.reload();
  }
}
