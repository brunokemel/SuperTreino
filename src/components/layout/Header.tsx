import { Bell, CalendarDays, ChevronRight, Menu } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { HeaderContainer } from "./Header.styles";
export function Header() {
  const { page, name, reminders, setModal, mobile, setMobile, navigate } =
    useApp();
  return (
    <HeaderContainer>
      <div className="breadcrumb">
        <button
          className="mobile-toggle"
          aria-label="Abrir menu"
          onClick={() => setMobile(!mobile)}
        >
          <Menu size={22} />
        </button>
        <span>Meu espaço</span>
        <ChevronRight size={14} />
        <strong>{page}</strong>
      </div>
      <div className="top-actions">
        <span className="today-date">
          <CalendarDays size={16} />
          {new Intl.DateTimeFormat("pt-BR", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }).format(new Date())}
        </span>
        <div className="top-divider" />
        <button
          className="notification-button"
          aria-label="Ver lembretes"
          onClick={() => navigate("Lembretes")}
        >
          <Bell size={20} />
          {reminders.some((r) => r.active) && <i />}
        </button>
        <button
          className="avatar small"
          aria-label="Abrir perfil"
          onClick={() => setModal("login")}
        >
          {(name || "A")[0].toUpperCase()}
        </button>
      </div>
    </HeaderContainer>
  );
}
