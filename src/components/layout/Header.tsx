import { Logo } from "../ui/Logo";
import { Avatar } from "../../features/profile/Avatar";
import { Bell, CalendarDays, ChevronRight, Menu } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { HeaderContainer } from "./Header.styles";
import { WorkoutChat } from "../../features/WorkoutChat";
export function Header() {
  const {
    page,
    name,
    profileId,
    variants,
    reminders,
    setModal,
    mobile,
    setMobile,
    navigate,
  } = useApp();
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
        <button
          className="mobile-brand"
          onClick={() => navigate("Visão geral")}
        >
          <Logo size={52} />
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
        <WorkoutChat />
        <button
          className="notification-button"
          aria-label="Ver lembretes"
          onClick={() => navigate("Lembretes")}
        >
          <Bell size={20} />
          {reminders.some((r) => r.active) && <i />}
        </button>
        <button
          style={{ padding: 0, border: 0, borderRadius: "50%" }}
          aria-label="Abrir perfil"
          onClick={() => setModal("login")}
        >
          <Avatar
            identity={profileId || name}
            variant={variants[profileId]}
            size={34}
          />
        </button>
      </div>
    </HeaderContainer>
  );
}
