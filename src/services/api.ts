// Centralize future backend calls here. Never put private API keys in VITE_ variables.
export const apiBaseUrl =
  (import.meta as ImportMeta & { env: Record<string, string> }).env
    .VITE_API_URL || "";
export async function apiRequest<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  if (!apiBaseUrl)
    throw new Error("Configure VITE_API_URL para conectar o backend.");
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!response.ok) throw new Error(`Erro na API: ${response.status}`);
  return response.json() as Promise<T>;
}
