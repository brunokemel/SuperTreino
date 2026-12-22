import { useState } from "react";
import { Bell } from "lucide-react";
import { useApp } from "../../state/AppContext";
export function ReminderForm() {
  const { reminders, setReminders, setModal, setNotice } = useApp();
  const [reminderText, setReminderText] = useState("");
  const [reminderTime, setReminderTime] = useState("18:00");

  return (
    <>
      <span className="eyebrow">CONSTÂNCIA NO DIA A DIA</span>
      <h2>Novo lembrete</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setReminders([
            ...reminders,
            {
              id: Date.now(),
              text: reminderText.trim(),
              time: reminderTime,
              active: true,
            },
          ]);
          setReminderText("");
          setModal(null);
          setNotice("Lembrete criado.");
        }}
      >
        <label>
          O que lembrar?
          <input
            required
            maxLength={100}
            value={reminderText}
            onChange={(e) => setReminderText(e.target.value)}
            placeholder="Ex.: Hora do treino!"
          />
        </label>
        <label>
          Horário diário
          <input
            required
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
          />
        </label>
        <button className="button primary" type="submit">
          <Bell size={16} />
          Criar lembrete
        </button>
      </form>
    </>
  );
}
