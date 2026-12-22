import { request, sessionKey } from "./api";
export async function login(login: string, password: string) {
  const result = await request<{ token: string }>("/login", "POST", {
    login,
    password,
  });
  if (!result.token) throw Error("Sessão inválida");
  sessionStorage.setItem(sessionKey, result.token);
  window.location.reload();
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
