import { useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { styled } from "styled-components";
import { useApp } from "../state/AppContext";
import { request } from "../services/api";
import { days } from "../data/workouts";
import { trainingContext, replaceDay, type Suggested } from "./trainingContext";

type Message = { role: "user" | "assistant"; content: string };
const suggestions = [
  "Como está a divisão dos meus treinos?",
  "Quais exercícios de peito tenho no catálogo?",
  "Como melhorar o treino do dia selecionado?",
];

export function WorkoutChat() {
  const app = useApp();
  const { account } = app;
  const [builder, setBuilder] = useState(false);
  const [target, setTarget] = useState(app.day);
  const [focus, setFocus] = useState("");
  const [prefs, setPrefs] = useState(
    app.trainingPreferences ?? {
      goal: "Hipertrofia",
      level: "Iniciante",
      minutes: 45,
    },
  );
  const [preview, setPreview] = useState<Suggested[]>([]);
  const groups = [...new Set(app.exercises.map((e) => e.group))];
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending, error, preview]);

  async function generate() {
    setPending(true);
    setError("");
    setPreview([]);
    try {
      const { workout } = await request<{
        workout: { number: number; sets: number; reps: string }[];
      }>(
        "/chat",
        "POST",
        {
          context: trainingContext(
            { ...app, trainingPreferences: prefs },
            target,
          ),
          focus: focus || null,
        },
        account.token,
        30000,
      );
      const items = workout.map(({ number, sets, reps }) => {
        const { id, name } = app.exercises[number - 1];
        return { id, name, sets, reps };
      });
      app.setTrainingPreferences(prefs);
      setPreview(items);
    } catch (e) {
      setError(
        e instanceof Error && e.message === "429"
          ? "Limite atingido. Tente em um minuto."
          : "Não foi possível montar o treino. Tente novamente.",
      );
    } finally {
      setPending(false);
    }
  }

  function apply() {
    try {
      const result = replaceDay(app, target, focus || "Corpo todo", preview);
      app.setPlan(result.plan);
      app.setPrescriptions(result.prescriptions);
      app.setWorkoutTitles(result.workoutTitles);
      app.setDay(target);
      app.setCompleted([]);
      app.setSeconds(0);
      app.navigate("Meus treinos");
      app.setNotice("Treino atualizado para " + days[target].name + ".");
      setPreview([]);
      setBuilder(false);
      dialog.current?.close();
    } catch {
      setError("O catálogo mudou. Gere outra sugestão.");
    }
  }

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
        { messages: next.slice(-5), context: trainingContext(app, app.day) },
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
              setPreview([]);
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
        <div className="modes">
          {["Conversar", "Montar treino"].map((name, i) => (
            <button
              key={name}
              disabled={pending}
              aria-pressed={builder === Boolean(i)}
              onClick={() => {
                if (i && !preview.length) setTarget(app.day);
                setBuilder(Boolean(i));
                setError("");
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div
          className="conversation"
          ref={log}
          role="log"
          aria-label="Conversa"
        >
          {builder ? (
            <>
              {preview.length ? (
                <>
                  <h3>
                    {days[target].name} · {focus || "Corpo todo"}
                  </h3>
                  <small>
                    {prefs.goal} · {prefs.level} · {prefs.minutes} min
                  </small>
                  {preview.map((e) => (
                    <div className="item" key={e.id}>
                      <span>{e.name}</span>
                      <strong>
                        {e.sets} × {e.reps}
                      </strong>
                    </div>
                  ))}
                  <p>
                    Ao confirmar, você substitui “{app.workoutTitles[target]}” (
                    {app.plan[target].length} exercícios). Os outros dias
                    continuam iguais.
                  </p>
                  <button
                    className="action"
                    disabled={app.sync.status === "conflict"}
                    onClick={apply}
                  >
                    Substituir treino de {days[target].name}
                  </button>
                  <button className="suggestion" onClick={() => setPreview([])}>
                    Ajustar parâmetros
                  </button>
                </>
              ) : (
                <>
                  <div className="settings">
                    <label>
                      Dia
                      <select
                        value={target}
                        onChange={(e) => setTarget(Number(e.target.value))}
                      >
                        {days.map((d, i) => (
                          <option key={i} value={i}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Foco
                      <select
                        value={focus}
                        onChange={(e) => setFocus(e.target.value)}
                      >
                        <option value="">Corpo todo</option>
                        {groups.map((g) => (
                          <option key={g}>{g}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Objetivo
                      <select
                        value={prefs.goal}
                        onChange={(e) =>
                          setPrefs({ ...prefs, goal: e.target.value })
                        }
                      >
                        {[
                          "Hipertrofia",
                          "Força",
                          "Resistência",
                          "Condicionamento",
                        ].map((g) => (
                          <option key={g}>{g}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Nível
                      <select
                        value={prefs.level}
                        onChange={(e) =>
                          setPrefs({ ...prefs, level: e.target.value })
                        }
                      >
                        {["Iniciante", "Intermediário", "Avançado"].map((g) => (
                          <option key={g}>{g}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Duração
                      <select
                        value={prefs.minutes}
                        onChange={(e) =>
                          setPrefs({
                            ...prefs,
                            minutes: Number(e.target.value),
                          })
                        }
                      >
                        {[20, 30, 45, 60, 90].map((m) => (
                          <option value={m} key={m}>
                            {m} min
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <p>
                    Gerar a prévia salva objetivo, nível e duração no perfil. A
                    ficha só muda após sua confirmação.
                  </p>
                  <button
                    className="action"
                    disabled={pending || !app.exercises.length}
                    onClick={generate}
                  >
                    Gerar prévia
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              {!messages.length && (
                <>
                  <h2>Qual é sua dúvida de treino?</h2>
                  <p>
                    Posso consultar suas cinco fichas e os{" "}
                    {app.exercises.length} exercícios do catálogo. Dia
                    selecionado — {days[app.day].name}.
                  </p>
                  {suggestions.map((q) => (
                    <button
                      className="suggestion"
                      key={q}
                      onClick={() => send(q)}
                    >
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
            </>
          )}
          {pending && <p>Preparando resposta…</p>}
          {error && <p role="alert">{error}</p>}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!builder) void send(draft);
          }}
        >
          <small>
            A NVIDIA recebe catálogo, fichas, preferências e, no chat, mensagens
            recentes. Evite dados pessoais. A IA pode errar.
          </small>
          {!builder && (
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
          )}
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
  .modes,
  .item {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
    padding: 10px 16px;
    border-bottom: 1px solid #e3e6dd;
  }
  .item {
    padding: 10px 0;
    margin-bottom: 8px;
  }
  .item strong {
    flex: none;
    white-space: nowrap;
  }
  .modes button,
  .action {
    justify-content: center;
    flex: 1;
    font-weight: 700;
    border-radius: 10px;
  }
  .modes [aria-pressed="true"] {
    background: #ffdfcc;
    color: #853510;
  }
  button.action {
    background: #141916;
    color: white;
    width: 100%;
    padding: 12px;
  }
  .settings {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 16px;
  }
  select {
    display: block;
    width: 100%;
    padding: 9px 4px;
    border: 1px solid #dfe3da;
    border-radius: 9px;
    background: white;
    color: inherit;
    font: inherit;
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
