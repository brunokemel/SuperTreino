import { Demo } from "../catalog/Demo";
import { Check, Dumbbell, Timer } from "lucide-react";
import { useApp } from "../../state/AppContext";
export function WorkoutSession() {
  const {
    day,
    completed,
    setCompleted,
    seconds,
    todayExercises,
    finish,
    workoutTitles,
  } = useApp();
  return (
    <>
      <div className="workout-live">
        <span className="eyebrow">
          TREINO {String.fromCharCode(65 + day)} · VAMOS PRA CIMA
        </span>
        <span>
          <Timer size={15} />
          {Math.floor(seconds / 60)
            .toString()
            .padStart(2, "0")}
          :{(seconds % 60).toString().padStart(2, "0")}
        </span>
      </div>
      <h2>{workoutTitles[day]}</h2>
      <p>Marque cada exercício ao terminar suas séries.</p>
      <div className="workout-progress">
        <span
          style={{
            width: `${todayExercises.length ? (completed.length / todayExercises.length) * 100 : 0}%`,
          }}
        />
      </div>
      <div className="live-exercises">
        {todayExercises.map((e) => (
          <div key={e.id}>
            <button
              className={`live-row ${completed.includes(e.id) ? "done" : ""}`}
              onClick={() =>
                setCompleted(
                  completed.includes(e.id)
                    ? completed.filter((id) => id !== e.id)
                    : [...completed, e.id],
                )
              }
            >
              <span className="check-box">
                {completed.includes(e.id) && <Check size={17} />}
              </span>
              <div>
                <strong>{e.name}</strong>
                <small>
                  {e.sets} séries × {e.reps} repetições
                </small>
              </div>
              <Dumbbell size={20} />
            </button>
            <Demo exercise={e} />
          </div>
        ))}
      </div>
      <button
        className="button primary"
        disabled={
          !todayExercises.length || completed.length !== todayExercises.length
        }
        onClick={finish}
      >
        <Check size={17} />
        Concluir treino ({completed.length}/{todayExercises.length})
      </button>
    </>
  );
}
