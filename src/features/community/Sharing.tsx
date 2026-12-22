import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { days } from "../../data/workouts";
import { request } from "../../services/api";
import {
  importWeek,
  snapshot,
  type SharedWorkout,
  type SharedWeek,
} from "./workoutCopy";

const path = "/compartilhamentos";
type Received = {
  dia: number;
  id: string;
  login: string;
  treino: SharedWorkout;
};

export function ShareWorkout() {
  const { account, day, todayExercises, workoutTitles, setModal, setNotice } =
    useApp();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const title = workoutTitles[day].trim() || days[day].title;
  return (
    <>
      <span className="eyebrow">{days[day].name}</span>
      <h2>Compartilhar treino</h2>
      <p>
        {title} · {todayExercises.length} exercício(s)
      </p>
      <p>
        O perfil recebe uma cópia com séries e repetições. Reenviar este dia
        atualiza a cópia na caixa de entrada.
      </p>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          if (busy) return;
          const login = String(new FormData(event.currentTarget).get("login"))
            .trim()
            .toLowerCase();
          if (login === account.login) return setError("Escolha outro perfil.");
          setBusy(true);
          setError("");
          try {
            await request(
              path,
              "POST",
              { login, day, ...snapshot(title, todayExercises) },
              account.token,
            );
            setNotice("Treino enviado para @" + login + ".");
            setModal((current) => (current === "share" ? "edit" : current));
          } catch (err) {
            const code = err instanceof Error ? err.message : "";
            setError(
              code === "404"
                ? "Perfil não encontrado."
                : code === "429"
                  ? "Aguarde um minuto antes de enviar novamente."
                  : code === "400"
                    ? "Confira os exercícios e as repetições. O limite é de 100 exercícios."
                    : "Falha ao enviar. Tente novamente.",
            );
            setBusy(false);
          }
        }}
      >
        <label>
          Usuário de destino
          <input
            name="login"
            placeholder="Nome de usuário"
            required
            pattern="[a-zA-Z0-9_]{3,32}"
            autoCapitalize="none"
            disabled={busy}
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="button primary" disabled={busy}>
          <Send size={16} />
          {busy ? "Enviando…" : "Enviar cópia"}
        </button>
        <button
          type="button"
          className="text-button"
          onClick={() => setModal("edit")}
        >
          Voltar à edição
        </button>
      </form>
    </>
  );
}

export function Inbox() {
  const app = useApp();
  const [items, setItems] = useState<Received[]>();
  const [retry, setRetry] = useState(0);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);

  const [busy, setBusy] = useState(false);
  const item = items?.[index];
  useEffect(() => {
    let active = true;
    request<Received[]>(path, "GET", undefined, app.account.token)
      .then((rows) => {
        if (active) setItems(rows);
      })
      .catch(() => {
        if (active) setError("Não foi possível carregar os treinos.");
      });
    return () => {
      active = false;
    };
  }, [app.account.token, retry]);

  return (
    <>
      <span className="eyebrow">COMPARTILHAMENTO</span>
      <h2>Treinos recebidos</h2>
      <p>
        Seu usuário é <strong>{app.account.login}</strong>. Para enviar um
        treino, abra “Editar divisão”.
      </p>
      {error && <p role="alert">{error}</p>}
      {!items &&
        (error ? (
          <button
            className="button secondary"
            onClick={() => {
              setError("");
              setRetry((n) => n + 1);
            }}
          >
            Tentar novamente
          </button>
        ) : (
          <p role="status">Buscando treinos…</p>
        ))}
      {items?.length === 0 && <p>Você ainda não recebeu treinos.</p>}
      {items && item && (
        <>
          <label>
            Treino e remetente
            <select
              disabled={busy}
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
            >
              {items.map((row, i) => (
                <option key={row.id} value={i}>
                  {days[row.dia].short} · {row.treino.title} · @{row.login}
                </option>
              ))}
            </select>
          </label>
          <ImportForm
            week={Object.fromEntries(
              items
                .filter((row) => row.login === item.login)
                .map((row) => [row.dia, row.treino]),
            )}
            key={item.id}
            workout={item.treino}
            initialDay={item.dia}
            busy={busy}
          />
          <button
            type="button"
            className="text-button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setError("");
              try {
                await request(
                  path + "/descartar",
                  "POST",
                  { id: item.id },
                  app.account.token,
                );
                setItems(items.filter((row) => row.id !== item.id));
                setIndex(0);
              } catch {
                setError("Falha ao descartar. Tente novamente.");
              } finally {
                setBusy(false);
              }
            }}
          >
            Descartar da caixa de entrada
          </button>
        </>
      )}
    </>
  );
}

export function ImportForm({
  workout,
  initialDay,
  busy,
  week,
  room = false,
}: {
  workout?: SharedWorkout;
  initialDay: number;
  busy: boolean;
  week: SharedWeek;
  room?: boolean;
}) {
  const app = useApp();
  const [day, setDay] = useState(initialDay);
  const [mode, setMode] = useState<"day" | "week" | null>(null);
  const published = days.flatMap((_, i) => (week[i] ? [i] : []));
  if (!published.length) return null;
  return (
    <>
      {!room && workout && (
        <div className="edit-list">
          {workout.exercises.map((e) => (
            <p key={e.id}>
              <strong>{e.name}</strong> · {e.equipment} · {e.sets} × {e.reps}
            </p>
          ))}
        </div>
      )}
      <div className="copy-actions">
        {workout && (
          <button
            className="button primary"
            aria-expanded={mode === "day"}
            onClick={() => setMode(mode === "day" ? null : "day")}
          >
            Pegar treino
          </button>
        )}
        <button
          className="button secondary"
          aria-expanded={mode === "week"}
          onClick={() => setMode(mode === "week" ? null : "week")}
        >
          Usar como treino principal
        </button>
      </div>
      {mode && (
        <form
          className="copy-preview"
          onSubmit={(event) => {
            event.preventDefault();
            const whole = mode === "week";
            if (!whole && !workout) return;
            const result = importWeek(
              { ...app, exercises: app.storedExercises },
              whole ? week : { [day]: workout },
            );
            app.setExercises(result.exercises);
            app.setPlan(result.plan);
            app.setPrescriptions(result.prescriptions);
            app.setWorkoutTitles(result.workoutTitles);
            app.setDay(
              whole
                ? published.includes(initialDay)
                  ? initialDay
                  : published[0]
                : day,
            );
            app.setCompleted([]);
            app.setSeconds(0);
            app.setModal(null);
            app.setNotice(
              whole
                ? "Rotina principal atualizada."
                : "Treino importado para " + days[day].name + ".",
            );
          }}
        >
          {mode === "week" ? (
            <>
              <strong>Revisar treino principal</strong>
              <p>
                Estes dias serão substituídos. Os demais dias e seu histórico
                serão mantidos. A cópia não acompanha futuras edições.
              </p>
              <ul>
                {published.map((i) => (
                  <li key={i}>
                    <b>{days[i].short}</b> · {app.workoutTitles[i]} →{" "}
                    {week[i]?.title} ({week[i]?.exercises.length} exercícios)
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <label>
                Dia de destino
                <select
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value))}
                >
                  {days.map((d, i) => (
                    <option key={i} value={i}>
                      {d.name} · {app.workoutTitles[i]}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                Isso substitui “{app.workoutTitles[day]}” apenas em{" "}
                {days[day].name}.
              </p>
            </>
          )}
          <button
            className="button primary"
            disabled={
              busy ||
              app.sync.status === "conflict" ||
              app.sync.status === "error"
            }
          >
            {mode === "week"
              ? "Confirmar treino principal"
              : "Substituir treino e importar"}
          </button>
          <button
            type="button"
            className="text-button"
            onClick={() => setMode(null)}
          >
            Cancelar
          </button>
        </form>
      )}
    </>
  );
}
