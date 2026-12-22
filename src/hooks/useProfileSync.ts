import { useEffect, useRef, useState } from "react";
import { profileRequest } from "../services/api";
import type { Account, Profile } from "../state/Account";
export function useProfileSync(account: Account | null, profile: Profile) {
  const [status, setStatus] = useState<
    "saved" | "pending" | "error" | "conflict"
  >("saved");
  const [retry, setRetry] = useState(0);
  const version = useRef(account?.versao ?? 0);
  const writing = useRef(false);
  const doc = account ? JSON.stringify(profile) : "";
  // JSONB pode devolver as chaves em outra ordem. Compare com o estado já hidratado.
  const saved = useRef(account?.dados ? doc : "");
  useEffect(() => {
    if (
      !account ||
      writing.current ||
      status === "conflict" ||
      status === "error"
    )
      return;
    if (saved.current === doc) {
      setStatus("saved");
      return;
    }
    setStatus("pending");
    // Agrupa a digitação e só envia a próxima revisão depois da confirmação da anterior.
    const timer = setTimeout(async () => {
      writing.current = true;
      try {
        const result = await profileRequest(account.token, {
          versao: version.current,
          dados: JSON.parse(doc),
        });
        version.current = result.versao;
        saved.current = doc;
        setRetry((n) => n + 1);
      } catch (error) {
        setStatus(
          error instanceof Error && error.message === "409"
            ? "conflict"
            : "error",
        );
      } finally {
        writing.current = false;
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [account, doc, retry, status]);
  useEffect(() => {
    if (status === "saved") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [status]);
  return { status, retrySave: () => setStatus("pending") };
}
