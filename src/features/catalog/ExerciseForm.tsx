import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { gym } from "../../data/workouts";
export function ExerciseForm() {
  const {
    exercises,
    setExercises,
    setModal,
    setNotice,
    editingExercise,
    plan,
    setPlan,
  } = useApp();
  const [customName, setCustomName] = useState(editingExercise?.name || "");
  const [customGroup, setCustomGroup] = useState(
    editingExercise?.group || "Peito",
  );
  const [customSets, setCustomSets] = useState(editingExercise?.sets || 3);
  const [customReps, setCustomReps] = useState(
    editingExercise?.reps || "10–12",
  );
  const [equipment, setEquipment] = useState(
    editingExercise?.equipment || "Halteres",
  );

  return (
    <>
      <span className="eyebrow">SEU CATÁLOGO, SUAS ESCOLHAS</span>
      <h2>{editingExercise ? "Editar exercício" : "Novo exercício"}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!customName.trim() || !customReps.trim() || !equipment.trim())
            return;
          const exercise = {
            id: editingExercise?.id || Date.now(),
            name: customName.trim(),
            group: customGroup,
            equipment: equipment.trim(),
            sets: customSets,
            reps: customReps,
            image: editingExercise?.image || gym,
          };
          setExercises(
            editingExercise
              ? exercises.map((item) =>
                  item.id === exercise.id ? exercise : item,
                )
              : [...exercises, exercise],
          );
          setCustomName("");
          setModal(null);
          setNotice(
            editingExercise
              ? "Exercício atualizado."
              : "Exercício adicionado ao catálogo.",
          );
        }}
      >
        <label>
          Nome do exercício
          <input
            required
            value={customName}
            maxLength={80}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Ex.: Elevação lateral"
          />
        </label>
        <label>
          Equipamento
          <input
            required
            maxLength={40}
            value={equipment}
            onChange={(event) => setEquipment(event.target.value)}
            placeholder="Ex.: Halteres"
          />
        </label>
        <label>
          Grupo muscular
          <select
            value={customGroup}
            onChange={(e) => setCustomGroup(e.target.value)}
          >
            {[
              "Peito",
              "Tríceps",
              "Quadríceps",
              "Costas",
              "Bíceps",
              "Posterior",
              "Panturrilha",
              "Ombros",
            ].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <div className="form-columns">
          <label>
            Séries
            <input
              type="number"
              required
              min={1}
              max={20}
              value={customSets}
              onChange={(e) => setCustomSets(Number(e.target.value))}
            />
          </label>
          <label>
            Repetições
            <input
              required
              value={customReps}
              maxLength={20}
              onChange={(e) => setCustomReps(e.target.value)}
            />
          </label>
        </div>
        <button className="button primary" type="submit">
          <Plus size={17} />
          Salvar exercício
        </button>
      </form>
      {editingExercise && (
        <>
          <p className="form-note">
            Excluir remove este exercício do catálogo e de todos os dias. Séries
            personalizadas por dia permanecem independentes.
          </p>
          <button
            className="text-button delete-exercise"
            onClick={() => {
              setExercises(
                exercises.filter((item) => item.id !== editingExercise.id),
              );
              setPlan(
                plan.map((items) =>
                  items.filter((id) => id !== editingExercise.id),
                ),
              );
              setModal(null);
              setNotice("Exercício removido do catálogo e dos treinos.");
            }}
          >
            <Trash2 size={15} />
            Excluir exercício
          </button>
        </>
      )}
    </>
  );
}
