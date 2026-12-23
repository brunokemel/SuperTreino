import type { Catalog } from "../data/workouts";
import type { Profile, Account } from "../state/Account";
export const base =
  (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/v1/treinos";
export const sessionKey = "st-api-session";
export async function request<T>(
  path: string,
  method = "GET",
  data?: unknown,
  token?: string,
  timeoutMs = 15000,
): Promise<T> {
  const response = await fetch(base + path, {
    method,
    headers: {
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(data ? { "Content-Type": "application/json" } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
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
export type ProfileResponse = Pick<
  Account,
  "id" | "login" | "versao" | "dados"
> & { nome: string; catalogo?: Catalog };
export async function loadAccount(
  token: string,
  initial?: ProfileResponse,
  onCatalog?: () => void,
) {
  const { id, login, nome, versao, dados, catalogo } =
    initial ??
    (await request<ProfileResponse>(
      "/perfil?inicio=1",
      "GET",
      undefined,
      token,
    ));
  if (!id || !login || !Number.isInteger(versao))
    throw Error("Perfil inválido");
  // Compatibilidade com a API anterior durante a publicação.
  if (!catalogo) onCatalog?.();
  const catalog =
    catalogo ?? (await request<Catalog>("/catalogo", "GET", undefined, token));
  return {
    user: { id, login, initialName: nome, versao, dados, token },
    catalog,
  };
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
