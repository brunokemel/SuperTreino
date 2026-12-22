import { RemindersPreviewContainer } from "./RemindersPreview.styles";
import { ArrowRight, Bell, Plus } from "lucide-react";
import { useApp } from "../../state/AppContext";
export function RemindersPreview() {
  const { reminders, setReminders, setModal, navigate } = useApp();
  return (
    <RemindersPreviewContainer>
      <section className="reminder-card">
        <div className="section-heading">
          <h2>
            <Bell size={18} />
            Lembretes
          </h2>
          <button
            className="icon-button"
            aria-label="Adicionar lembrete"
            onClick={() => setModal("reminder")}
          >
            <Plus size={18} />
          </button>
        </div>
        {reminders.slice(0, 2).map((r) => (
          <div className="mini-reminder" key={r.id}>
            <span className="reminder-time">
              {r.time}
              <small>Todos os dias</small>
            </span>
            <button
              className={`toggle ${r.active ? "on" : ""}`}
              aria-label={`${r.active ? "Desativar" : "Ativar"} ${r.text}`}
              aria-pressed={r.active}
              onClick={() =>
                setReminders(
                  reminders.map((item) =>
                    item.id === r.id ? { ...item, active: !item.active } : item,
                  ),
                )
              }
            >
              <span />
            </button>
            <p>{r.text}</p>
          </div>
        ))}
        <button className="text-button" onClick={() => navigate("Lembretes")}>
          Gerenciar lembretes
          <ArrowRight size={14} />
        </button>
      </section>
    </RemindersPreviewContainer>
  );
}
