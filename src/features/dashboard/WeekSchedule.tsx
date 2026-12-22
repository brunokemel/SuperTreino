import { WeekScheduleContainer } from "./WeekSchedule.styles";
import {
  ArrowRight,
  Clock3,
  Dumbbell,
  MoreHorizontal,
  Play,
  Settings2,
} from "lucide-react";
import { useApp } from "../../state/AppContext";
import { days } from "../../data/workouts";
export function WeekSchedule() {
  const {
    plan,
    day,
    setDay,
    setModal,
    setCompleted,
    setSeconds,
    todayExercises,
    workoutTitles,
  } = useApp();
  return (
    <WeekScheduleContainer>
      <section className="weekly-section">
        <div className="section-heading">
          <div>
            <h2>
              Sua semana de treino
              <span className="tiny-tag">DIVISÃO ABCDE</span>
            </h2>
            <p>Organização pra manter o foco no que importa.</p>
          </div>
          <button className="text-button" onClick={() => setModal("edit")}>
            Editar divisão
            <Settings2 size={14} />
          </button>
        </div>
        <div className="week-days">
          {days.map((d, i) => (
            <button
              key={d.short}
              onClick={() => setDay(i)}
              className={`day-card ${day === i ? "selected" : ""}`}
            >
              <div>
                <span>{d.short}</span>
                {i === 0 ? (
                  <span className="day-marker">A</span>
                ) : (
                  <span className="day-letter">
                    {String.fromCharCode(65 + i)}
                  </span>
                )}
              </div>
              <Dumbbell size={20} />
              <strong>{workoutTitles[i]}</strong>
              <span className="day-footer">
                {plan[i].length} exercícios
                {day === i && <span className="selected-dot" />}
              </span>
            </button>
          ))}
        </div>
        <div className="workout-panel">
          <div className="workout-panel-heading">
            <div>
              <span className="workout-day">
                TREINO {String.fromCharCode(65 + day)} <span>•</span>{" "}
                {days[day].name.toUpperCase()}
              </span>
              <h3>{workoutTitles[day]}</h3>
              <div className="workout-meta">
                <span>
                  <Dumbbell size={14} />
                  {todayExercises.length} exercícios
                </span>
                <span>
                  <Clock3 size={14} />~{todayExercises.length * 12} min
                </span>
                <span>
                  <span className="level-bars">▂▄▆</span> Seu ritmo
                </span>
              </div>
            </div>
            <button
              className="icon-button"
              aria-label="Editar treino do dia"
              onClick={() => setModal("edit")}
            >
              <MoreHorizontal size={22} />
            </button>
          </div>
          <div className="exercise-preview">
            {todayExercises.slice(0, 3).map((e, i) => (
              <div className="exercise-row" key={e.id}>
                <span className="exercise-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <img src={e.image} alt="Equipamentos de academia" />
                <div>
                  <strong>{e.name}</strong>
                  <span>
                    {e.group} <i>•</i> {e.equipment}
                  </span>
                </div>
                <span className="set-info">
                  {e.sets} <span>×</span> {e.reps}
                </span>
              </div>
            ))}
          </div>
          <div className="workout-panel-bottom">
            <button
              className="text-button muted"
              onClick={() => {
                setCompleted([]);
                setSeconds(0);
                setModal("workout");
              }}
            >
              Ver treino completo
              <ArrowRight size={15} />
            </button>
            <button
              className="button primary compact"
              disabled={!todayExercises.length}
              onClick={() => {
                setCompleted([]);
                setSeconds(0);
                setModal("workout");
              }}
            >
              <Play size={14} fill="currentColor" />
              Iniciar treino
            </button>
          </div>
        </div>
      </section>
    </WeekScheduleContainer>
  );
}
