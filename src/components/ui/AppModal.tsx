import { useCallback } from "react";
import { X } from "lucide-react";
import { useDialog } from "../../hooks/useDialog";
import { useApp } from "../../state/AppContext";
import { LoginForm } from "../../features/profile/LoginForm";
import { ExerciseForm } from "../../features/catalog/ExerciseForm";
import { ReminderForm } from "../../features/reminders/ReminderForm";
import { WorkoutEditor } from "../../features/workouts/WorkoutEditor";
import { WorkoutSession } from "../../features/workouts/WorkoutSession";
import { Groups } from "../../features/community/Groups";
import { ShareWorkout, Inbox } from "../../features/community/Sharing";
import { HelpContent } from "../../features/community/HelpContent";
import { ModalContainer } from "./AppModal.styles";
export function AppModal() {
  const { modal, setModal } = useApp();
  const close = useCallback(() => setModal(null), [setModal]);
  const dialogRef = useDialog(close);
  return (
    <ModalContainer>
      <div
        className="modal-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(null);
        }}
      >
        <section
          ref={dialogRef}
          className={`modal ${modal === "workout" || modal === "edit" || modal === "groups" ? "wide-modal" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={
            modal === "groups"
              ? "Grupos de treino"
              : modal === "login"
                ? "Acessar Super Treinos"
                : "Configurar treino"
          }
        >
          <button
            className="modal-close icon-button"
            aria-label="Fechar"
            onClick={() => setModal(null)}
          >
            <X size={22} />
          </button>
          {modal === "login" && <LoginForm />}
          {modal === "exercise" && <ExerciseForm />}
          {modal === "reminder" && <ReminderForm />}
          {modal === "edit" && <WorkoutEditor />}
          {modal === "workout" && <WorkoutSession />}
          {modal === "groups" && <Groups />}
          {modal === "share" && <ShareWorkout />}
          {modal === "inbox" && <Inbox />}
          {modal === "help" && <HelpContent />}
        </section>
      </div>
    </ModalContainer>
  );
}
