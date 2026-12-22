import { Bell, Plus, Trash2 } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { RemindersContainer } from "./Reminders.styles";
export function Reminders() {
  const { reminders, setReminders, setModal, setNotice } = useApp();
  return (
    <RemindersContainer>
      <section className="standalone-panel">
        <div className="section-heading">
          <h2>Seus lembretes</h2>
          <button
            className="button primary compact"
            onClick={() => setModal("reminder")}
          >
            <Plus size={16} />
            Novo lembrete
          </button>
        </div>
        <p className="info-note">
          Os avisos aparecem enquanto o aplicativo estiver aberto. Ative as
          notificações do navegador para receber alertas.
        </p>
        <button
          className="button secondary"
          onClick={async () => {
            if (!("Notification" in window)) {
              setNotice("Este navegador não oferece notificações.");
              return;
            }
            const permission = await Notification.requestPermission();
            setNotice(
              permission === "granted"
                ? "Notificações ativadas."
                : "Notificações não autorizadas. Os avisos continuam no aplicativo.",
            );
          }}
        >
          Ativar notificações
        </button>
        {reminders.map((r) => (
          <div className="reminder-list-row" key={r.id}>
            <span className="stat-icon">
              <Bell size={20} />
            </span>
            <div>
              <strong>{r.text}</strong>
              <p>{r.time} · Todos os dias</p>
            </div>
            <button
              className={`toggle ${r.active ? "on" : ""}`}
              aria-label="Alternar lembrete"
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
            <button
              className="icon-button"
              aria-label="Excluir lembrete"
              onClick={() =>
                setReminders(reminders.filter((item) => item.id !== r.id))
              }
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </section>
    </RemindersContainer>
  );
}
