import { WorkoutExerciseRow } from "./WorkoutExerciseRow";
import { Check, Send } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { days } from "../../data/workouts";
export function WorkoutEditor() {
  const {
    exercises,
    plan,
    setPlan,
    day,
    setDay,
    setModal,
    todayExercises,
    workoutTitles,
    setWorkoutTitles,
  } = useApp();
  return (
    <>
      <span className="eyebrow">DO SEU JEITO</span>
      <h2>Personalizar treino</h2>
      <p>Selecione o dia. Adicione exercícios e ajuste as séries.</p>
      <div className="modal-day-tabs">
        {days.map((d, i) => (
          <button
            className={day === i ? "selected" : ""}
            key={d.short}
            onClick={() => setDay(i)}
          >
            {d.short}
          </button>
        ))}
      </div>
      <label className="add-select">
        Nome do treino
        <input
          value={workoutTitles[day]}
          maxLength={50}
          onChange={(event) =>
            setWorkoutTitles(
              workoutTitles.map((title, index) =>
                index === day ? event.target.value : title,
              ),
            )
          }
          onBlur={() => {
            if (!workoutTitles[day].trim())
              setWorkoutTitles(
                workoutTitles.map((title, index) =>
                  index === day ? days[day].title : title,
                ),
              );
          }}
        />
      </label>
      <button
        className="button secondary"
        disabled={!todayExercises.length}
        onClick={() => setModal("share")}
      >
        <Send size={16} /> Compartilhar treino
      </button>
      <div className="edit-list">
        {todayExercises.map((exercise) => (
          <WorkoutExerciseRow key={exercise.id} exercise={exercise} />
        ))}
      </div>
      <label className="add-select">
        Adicionar exercício
        <select
          value=""
          onChange={(e) => {
            setPlan(
              plan.map((p, i) =>
                i === day ? [...p, Number(e.target.value)] : p,
              ),
            );
          }}
        >
          <option value="" disabled>
            Escolha um exercício do catálogo
          </option>
          {exercises
            .filter((e) => !plan[day].includes(e.id))
            .map((e) => (
              <option key={e.id} value={e.id}>
                {e.name} · {e.group}
              </option>
            ))}
        </select>
      </label>
      <p className="form-note">
        Salvamento automático. Cada dia tem suas próprias séries e repetições.
      </p>
      <button className="button primary" onClick={() => setModal(null)}>
        <Check size={16} />
        Concluir edição
      </button>
    </>
  );
}
