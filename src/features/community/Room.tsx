import { styled } from "styled-components";
import { days, weekday } from "../../data/workouts";
import { Comments } from "./Comments";
import { ImportForm } from "./Sharing";
import type { SharedWeek } from "./workoutCopy";

const Panel = styled.div`
  margin-top: 16px;
  font-size: 13px;
  overflow-wrap: anywhere;
  .members {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-bottom: 16px;
  }
  .members span {
    border-radius: 16px;
    padding: 5px 9px;
    background: #eef0eb;
    color: #394137;
    font-size: 12px;
  }
  .members span:first-child {
    background: #ffebdf;
    color: #93380f;
  }
  .calendar {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 4px;
  }
  .calendar button {
    display: grid;
    place-items: center;
    gap: 5px;
    padding: 10px 0;
    background: white;
    color: #474d44;
    border: 1px solid #dfe4da;
    border-radius: 10px;
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
  }
  .calendar small {
    font-size: 10px;
    font-weight: 500;
  }
  .calendar [aria-current] {
    border-color: #ed6b35;
  }
  .calendar [aria-pressed="true"] {
    background: #232820;
    color: white;
  }
  .calendar [aria-pressed="true"] small {
    color: #ffaf83;
  }
  .routine {
    background: white;
    border-radius: 12px;
    padding: 15px;
    margin: 14px 0;
    border: 1px solid #e6e9e1;
  }
  .routine h3 {
    margin: 4px 0 10px;
  }
  .routine > small {
    color: #ad4010;
    font-weight: 700;
  }
  .movement {
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: space-between;
    padding: 9px 0;
    border-top: 1px solid #f1f1ee;
  }
  .movement small {
    display: block;
    color: #636859;
    margin-top: 3px;
  }
  .movement b {
    flex-shrink: 0;
    max-width: 40%;
    color: #994218;
  }
  .discussion {
    border-top: 1px solid #dfe4da;
    padding: 0 0 14px;
  }
  .discussion h3 {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .discussion form {
    display: flex;
    flex-direction: row;
    gap: 8px;
    margin: 0 0 10px;
  }
  .discussion form input {
    min-width: 0;
    font-size: 14px;
  }
  .discussion form .button {
    width: 44px;
    margin: 0;
    padding: 0;
    flex-shrink: 0;
  }
  .discussion p {
    color: #53594d;
    font-size: 13px;
  }
  .messages {
    max-height: 270px;
    overflow: auto;
  }
  article {
    background: #f0f2ec;
    padding: 10px 14px;
    margin-top: 6px;
    border-radius: 10px;
  }
  time {
    color: #62675e;
    margin-left: 8px;
    font-size: 11px;
  }
  @media (max-width: 420px) {
    .calendar button {
      font-size: 10px;
    }
    .calendar small {
      font-size: 9px;
    }
  }
`;

export type Group = {
  id: string;
  nome: string;
  login: string;
  codigo: string | null;
  membros: string[];
  treinos: SharedWeek;
};

export const weekDays = () => [
  ...days,
  { name: "Sábado", short: "SÁB" },
  { name: "Domingo", short: "DOM" },
];

export function Room({
  group,
  day,
  setDay,
  busy,
}: {
  group: Group;
  day: number;
  setDay: (day: number) => void;
  busy: boolean;
}) {
  const today = weekday();
  const week = weekDays();
  const workout = group.treinos[day];
  return (
    <Panel>
      <div className="members">
        <span>@{group.login} · criador</span>
        {group.membros?.map((login) => (
          <span key={login}>@{login}</span>
        ))}
      </div>
      <div className="calendar" role="group" aria-label="Dias da semana">
        {week.map((d, i) => (
          <button
            key={d.short}
            aria-label={d.name}
            aria-current={i === today ? "date" : undefined}
            aria-pressed={i === day}
            onClick={() => setDay(i)}
          >
            {d.short}
            <small>
              {i === today
                ? "Hoje"
                : group.treinos[i]
                  ? String.fromCharCode(65 + i)
                  : "—"}
            </small>
          </button>
        ))}
      </div>
      <div className="routine">
        <small>
          {week[day].name.toUpperCase()}{" "}
          {workout && " · " + workout.exercises.length + " EXERCÍCIOS"}
        </small>
        <h3>
          {workout?.title ??
            (day >= days.length
              ? "Dia de descanso"
              : "Nenhum treino publicado")}
        </h3>
        {workout?.exercises.map((e) => (
          <div className="movement" key={e.id}>
            <div>
              {e.name}
              <small>{e.equipment}</small>
            </div>
            <b>
              {e.sets} × {e.reps}
            </b>
          </div>
        ))}
      </div>
      <ImportForm
        key={day}
        workout={workout}
        initialDay={day}
        week={group.treinos}
        busy={busy}
        room
      />
      <Comments
        key={group.id + day}
        id={group.id}
        day={day}
        label={week[day].name}
      />
    </Panel>
  );
}
