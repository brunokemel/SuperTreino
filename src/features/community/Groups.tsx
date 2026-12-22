import { useEffect, useState } from "react";
import { useApp } from "../../state/AppContext";
import { days } from "../../data/workouts";
import { request } from "../../services/api";
import { snapshot, type SharedWorkout } from "./workoutCopy";
import { ImportForm } from "./Sharing";

type Group = {
  id: string;
  nome: string;
  login: string;
  codigo: string | null;
  total: number;
  treinos: Record<number, SharedWorkout>;
};

export function Groups() {
  const {
    account,
    day: currentDay,
    exercisesForDay,
    workoutTitles,
    setNotice,
  } = useApp();
  const [day, setDay] = useState(currentDay);
  const selectedExercises = exercisesForDay(day);
  const [groups, setGroups] = useState<Group[]>();
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const group = groups?.find((g) => g.id === selected) ?? groups?.[0];
  useEffect(() => {
    let active = true;
    request<Group[]>("/grupos", "GET", undefined, account.token)
      .then((rows) => {
        if (active) setGroups(rows);
      })
      .catch(() => {
        if (active) setError("Não foi possível carregar os grupos.");
      });
    return () => {
      active = false;
    };
  }, [account.token, retry]);

  async function update(action: string, data: object, message: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await request<{ id?: string }>(
        "/grupos",
        "POST",
        { action, ...data },
        account.token,
      );
      setSelected(result.id ?? "");
      setNotice(message);
      setGroups(undefined);
      setRetry((n) => n + 1);
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      setError(
        code === "429"
          ? "Aguarde um minuto e tente novamente."
          : action === "entrar" && (code === "400" || code === "404")
            ? "Convite inválido ou você já participa do grupo."
            : "Não foi possível concluir. Confira os dados e tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <span className="eyebrow">COMUNIDADE</span>
      <h2>Grupos de treino</h2>
      <p>
        Quem cria o grupo publica os treinos. Cada participante escolhe o que
        importar.
      </p>
      {error && <p role="alert">{error}</p>}
      {!groups &&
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
          <p role="status">Buscando grupos…</p>
        ))}
      {groups && (
        <>
          <details open={!group}>
            <summary>Criar ou entrar em um grupo</summary>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                update(
                  "criar",
                  { nome: new FormData(e.currentTarget).get("nome") },
                  "Grupo criado.",
                );
              }}
            >
              <label>
                Nome do grupo
                <input
                  required
                  name="nome"
                  maxLength={50}
                  placeholder="Turma da manhã"
                />
              </label>
              <button disabled={busy} className="button primary">
                Criar grupo
              </button>
            </form>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                update(
                  "entrar",
                  { codigo: new FormData(e.currentTarget).get("codigo") },
                  "Você entrou no grupo.",
                );
              }}
            >
              <label>
                Código de convite
                <input
                  required
                  name="codigo"
                  pattern="[a-fA-F0-9]{12}"
                  placeholder="Código de 12 caracteres"
                />
              </label>
              <button disabled={busy} className="button secondary">
                Entrar com código
              </button>
            </form>
          </details>
          {group && (
            <>
              <label className="add-select">
                Meus grupos
                <select
                  disabled={busy}
                  value={group.id}
                  onChange={(e) => setSelected(e.target.value)}
                >
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.nome} · @{g.login}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                {group.total} participante{group.total === 1 ? "" : "s"} ·
                Criado por @{group.login}
              </p>
              {group.codigo && (
                <>
                  <label className="add-select">
                    Convite privado · compartilhe apenas com participantes
                    <input
                      readOnly
                      value={group.codigo}
                      onFocus={(e) => e.target.select()}
                    />
                  </label>
                  <label className="add-select">
                    Publicar um treino da minha rotina
                    <select
                      disabled={busy}
                      value={day}
                      onChange={(e) => setDay(Number(e.target.value))}
                    >
                      {days.map((d, i) => (
                        <option key={d.short} value={i}>
                          {d.name} · {workoutTitles[i]}
                        </option>
                      ))}
                    </select>
                  </label>
                  {!selectedExercises.length && (
                    <p>Adicione exercícios a esse dia antes de publicar.</p>
                  )}
                  <button
                    className="button primary"
                    disabled={busy || !selectedExercises.length}
                    onClick={() =>
                      update(
                        "publicar",
                        {
                          id: group.id,
                          day,
                          ...snapshot(
                            workoutTitles[day].trim() || days[day].title,
                            selectedExercises,
                          ),
                        },
                        "Treino publicado no grupo.",
                      )
                    }
                  >
                    {group.treinos[day] ? "Atualizar" : "Publicar"} treino de{" "}
                    {days[day].name.toLowerCase()}
                  </button>
                </>
              )}
              <h3>Treinos do grupo</h3>
              {!Object.keys(group.treinos).length && (
                <p>Nenhum treino publicado.</p>
              )}
              {days.map(
                (d, i) =>
                  group.treinos[i] && (
                    <details key={group.id + i}>
                      <summary>
                        {d.short} · {group.treinos[i].title}
                      </summary>
                      <ImportForm
                        initialDay={i}
                        workout={group.treinos[i]}
                        busy={busy}
                      />
                    </details>
                  ),
              )}
              {!group.codigo && (
                <button
                  className="text-button"
                  disabled={busy}
                  onClick={() =>
                    update("sair", { id: group.id }, "Você saiu do grupo.")
                  }
                >
                  Sair do grupo
                </button>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
