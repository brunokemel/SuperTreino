import { auth } from "./auth";
import type { Profile } from "../state/Account";
type Document = { versao: number; dados: Profile | null };
export async function profileRequest(
  id: string,
  write?: Document,
): Promise<Document> {
  const session = (await auth?.getSession())?.data.session;
  if (!session || session.user.id !== id) throw Error("401");
  const base = import.meta.env.VITE_API_URL.replace(/\/$/, "");
  const response = await fetch(base + "/api/v1/treinos/perfil", {
    method: write ? "PUT" : "GET",
    headers: {
      Authorization: "Bearer " + session.access_token,
      "Content-Type": "application/json",
    },
    body: write ? JSON.stringify(write) : undefined,
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error(String(response.status));
  const result = await response.json();
  if (!Number.isSafeInteger(result.versao) || (!write && !("dados" in result)))
    throw Error("Resposta inválida");
  return result;
}
