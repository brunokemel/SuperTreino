import type { Profile, Account } from "../state/Account";
export const base =
  (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/v1/treinos";
export const sessionKey = "st-api-session";
export async function request<T>(
  path: string,
  method = "GET",
  data?: unknown,
  token?: string,
): Promise<T> {
  const response = await fetch(base + path, {
    method,
    headers: {
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(data ? { "Content-Type": "application/json" } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  if (
    response.status === 401 &&
    token &&
    sessionStorage.getItem(sessionKey) === token
  ) {
    sessionStorage.removeItem(sessionKey);
    window.location.reload();
  }
  if (!response.ok) throw Error(String(response.status));
  return response.json();
}
export async function loadAccount(token: string): Promise<Account> {
  const { id, login, nome, versao, dados } = await request<
    Account & { nome: string }
  >("/perfil", "GET", undefined, token);
  if (!id || !login || !Number.isInteger(versao))
    throw Error("Perfil inválido");
  return { id, login, initialName: nome, versao, dados, token };
}
export async function profileRequest(
  token: string,
  write: { versao: number; dados: Profile },
) {
  const result = await request<{ versao: number }>(
    "/perfil",
    "PUT",
    write,
    token,
  );
  if (result.versao !== write.versao + 1) throw Error("Versão inválida");
  return result;
}
