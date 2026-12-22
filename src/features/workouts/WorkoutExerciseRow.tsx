import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useApp } from "../../state/AppContext";
import type { Exercise } from "../../types";

export function WorkoutExerciseRow({ exercise }: { exercise: Exercise }) {
  const { prescriptions, setPrescriptions, plan, setPlan, day } = useApp();
  const [setsDraft, setSetsDraft] = useState(String(exercise.sets));

  const update = (changes: Partial<Exercise>) => {
    const key = `${day}:${exercise.id}`;
    setPrescriptions({
      ...prescriptions,
      [key]: { ...prescriptions[key], ...changes },
    });
  };

  return (
    <div className="edit-row">
      <div>
        <strong>{exercise.name}</strong>
        <small>{exercise.group}</small>
      </div>
      <label>
        Séries
        <input
          aria-label={`Séries de ${exercise.name}`}
          type="number"
          min={1}
          max={20}
          value={setsDraft}
          onChange={(event) => {
            setSetsDraft(event.target.value);
            const value = Number(event.target.value);
            if (Number.isInteger(value) && value >= 1 && value <= 20)
              update({ sets: value });
          }}
          onBlur={() => setSetsDraft(String(exercise.sets))}
        />
      </label>
      <label>
        Repetições
        <input
          aria-label={`Repetições de ${exercise.name}`}
          value={exercise.reps}
          maxLength={20}
          onChange={(event) => update({ reps: event.target.value })}
          onBlur={() => {
            if (!exercise.reps.trim()) update({ reps: "10–12" });
          }}
        />
      </label>
      <button
        className="icon-button"
        aria-label={`Remover ${exercise.name}`}
        onClick={() =>
          setPlan(
            plan.map((items, index) =>
              index === day ? items.filter((id) => id !== exercise.id) : items,
            ),
          )
        }
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}
