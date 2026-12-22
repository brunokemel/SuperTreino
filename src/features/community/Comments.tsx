import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { request } from "../../services/api";
import { useApp } from "../../state/AppContext";

type Comment = { id: string; login: string; texto: string; criado_em: string };

export function Comments({
  id,
  day,
  label,
}: {
  id: string;
  day: number;
  label: string;
}) {
  const { account } = useApp();
  const path = "/grupos/" + id + "/dias/" + day + "/comentarios";
  const [messages, setMessages] = useState<Comment[]>();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const revision = useRef(0);
  useEffect(() => {
    let active = true;
    async function refresh() {
      if (document.hidden) return;
      const version = ++revision.current;
      try {
        const rows = await request<Comment[]>(
          path,
          "GET",
          undefined,
          account.token,
        );
        if (active && version === revision.current) {
          setMessages(rows);
          setFailed(false);
        }
      } catch (err) {
        if (!active || version !== revision.current) return;
        if (err instanceof Error && err.message === "404") setMessages([]);
        setFailed(true);
      }
    }
    refresh();
    const timer = window.setInterval(refresh, 20000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [path, account.token, retry]);
  return (
    <section className="discussion">
      <h3>
        <MessageCircle size={17} /> Comentários · {label}
      </h3>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy || !draft.trim()) return;
          setBusy(true);
          setError("");
          try {
            const message = await request<Comment>(
              path,
              "POST",
              { texto: draft.trim() },
              account.token,
            );
            revision.current++;
            setMessages((rows) =>
              [
                message,
                ...(rows ?? []).filter((row) => row.id !== message.id),
              ].slice(0, 50),
            );
            setDraft("");
            setRetry((n) => n + 1);
          } catch (err) {
            setError(
              err instanceof Error && err.message === "429"
                ? "Aguarde um minuto para comentar."
                : "Falha no envio. Tente novamente.",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        <input
          aria-label={"Comentar em " + label}
          placeholder="Comente com a turma…"
          maxLength={500}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={busy}
        />
        <button
          className="button primary"
          aria-label="Enviar comentário"
          disabled={!draft.trim() || busy}
        >
          <Send size={17} />
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      {failed ? (
        <button className="text-button" onClick={() => setRetry((n) => n + 1)}>
          Falha ao atualizar. Tentar novamente
        </button>
      ) : !messages ? (
        <p role="status">Buscando comentários…</p>
      ) : (
        !messages.length && <p>Seja o primeiro a comentar neste dia.</p>
      )}
      <div className="messages" aria-live="polite">
        {messages?.map((m) => (
          <article key={m.id}>
            <strong>@{m.login}</strong>
            <time dateTime={m.criado_em}>
              {new Date(m.criado_em).toLocaleString("pt-BR", {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </time>
            <p>{m.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
