import { useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { styled } from "styled-components";
import { useApp } from "../state/AppContext";
import { request } from "../services/api";

type Message = { role: "user" | "assistant"; content: string };
const suggestions = [
  "Como começar a treinar três vezes por semana?",
  "Como melhorar meu agachamento?",
  "Quando devo aumentar a carga?",
];

export function WorkoutChat() {
  const { account } = useApp();
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending, error]);

  async function send(text: string) {
    if (pending || !text.trim()) return;
    const next: Message[] = [
      ...messages,
      { role: "user", content: text.trim() },
    ];
    setMessages(next);
    setPending(true);
    setDraft("");
    setError("");
    try {
      const { answer } = await request<{ answer: string }>(
        "/chat",
        "POST",
        { messages: next.slice(-5) },
        account.token,
        30000,
      );
      if (!answer) throw Error();
      setMessages([...next, { role: "assistant", content: answer }]);
    } catch (e) {
      setMessages(messages);
      setDraft(text);
      setError(
        e instanceof Error && e.message === "429"
          ? "Limite de mensagens atingido. Tente em um minuto."
          : "Assistente indisponível. Tente novamente em instantes.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Trigger
        aria-label="Abrir chat de treino"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          if (log.current) log.current.scrollTop = log.current.scrollHeight;
        }}
      >
        <Sparkles size={17} /> <span>Treino IA</span>
      </Trigger>
      <Panel ref={dialog} aria-label="Treino IA">
        <div className="bar">
          <Sparkles size={19} color="#ff8753" />
          <strong>Treino IA</strong>
          <button
            aria-label="Limpar conversa"
            disabled={pending}
            onClick={() => {
              setMessages([]);
              setError("");
              setDraft("");
            }}
          >
            <RotateCcw size={17} />
          </button>
          <button
            aria-label="Fechar chat"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <div
          className="conversation"
          ref={log}
          role="log"
          aria-label="Conversa"
        >
          {!messages.length && (
            <>
              <h2>Qual é sua dúvida de treino?</h2>
              <p>
                Vamos falar de exercícios, cargas ou descanso. Escolha uma
                pergunta ou escreva a sua.
              </p>
              {suggestions.map((q) => (
                <button className="suggestion" key={q} onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </>
          )}
          {messages.map((m, i) => (
            <p className={m.role} key={i}>
              {m.content}
            </p>
          ))}
          {pending && <p>Preparando resposta…</p>}
          {error && <p role="alert">{error}</p>}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(draft);
          }}
        >
          <small>
            A NVIDIA recebe as mensagens recentes. Evite dados pessoais. A IA
            pode errar e não substitui orientação profissional.
          </small>
          <div>
            <input
              aria-label="Pergunta"
              placeholder="Pergunte sobre seu treino…"
              maxLength={800}
              value={draft}
              readOnly={pending}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button
              aria-label="Enviar pergunta"
              disabled={pending || !draft.trim()}
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </form>
      </Panel>
    </>
  );
}

const Trigger = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  background: #fff1e9;
  color: #a63d12;
  border: 1px solid #ffd6c0;
  border-radius: 20px;
  padding: 8px 13px;
  font-size: 12px;
  font-weight: 700;
  &:hover {
    background: #ffdfcc;
  }
  @media (max-width: 800px) {
    padding: 8px;
    span {
      display: none;
    }
  }
`;
const Panel = styled.dialog`
  padding: 0;
  border: 0;
  border-radius: 20px;
  color: #222522;
  background: #f8f9f6;
  width: min(420px, 94vw);
  height: min(610px, 92dvh);
  box-shadow: 0 18px 70px #14191640;
  &[open] {
    display: flex;
    flex-direction: column;
  }
  &::backdrop {
    background: #14191670;
  }
  button {
    background: none;
    border: 0;
    display: flex;
    padding: 8px;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #141916;
    color: white;
    padding: 14px 18px;
  }
  strong {
    flex: 1;
    font-size: 16px;
  }
  .conversation {
    flex: 1;
    overflow: auto;
    padding: 20px;
    font-size: 14px;
    line-height: 1.55;
  }
  h2 {
    margin: 14px 0 6px;
    font-size: 21px;
    letter-spacing: -0.6px;
  }
  p {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    margin-bottom: 14px;
  }
  .suggestion,
  .assistant,
  .user {
    background: white;
    border: 1px solid #e3e6dd;
    border-radius: 14px;
    padding: 11px 14px;
  }
  .suggestion {
    text-align: left;
    margin-top: 10px;
  }
  .suggestion:hover {
    border-color: #f46b35;
  }
  .user {
    width: fit-content;
    max-width: 88%;
    margin-left: auto;
    background: #fff1e9;
    border-color: #ffd6c0;
  }
  form {
    background: white;
    padding: 14px 18px 18px;
    border-top: 1px solid #e3e6dd;
  }
  small {
    display: block;
    color: #64695e;
    line-height: 1.45;
    margin-bottom: 10px;
  }
  form div {
    display: flex;
    border: 1px solid #dfe3da;
    padding: 6px;
    border-radius: 14px;
  }
  input {
    flex: 1;
    border: none;
    padding: 0 8px;
    font-size: 16px;
  }
  form button {
    border-radius: 10px;
    background: #f46b35;
    color: white;
  }
`;
