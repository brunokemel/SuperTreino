import { Logo } from "../ui/Logo";
import { Avatar } from "../../features/profile/Avatar";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Dumbbell,
  Flame,
  LayoutDashboard,
  Settings2,
  TrendingUp,
  Users,
  Inbox,
  Zap,
} from "lucide-react";
import { useApp } from "../../state/AppContext";
import { SidebarContainer } from "./Sidebar.styles";
export function Sidebar() {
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
    <SidebarContainer className={mobile ? "open" : ""}>
      <a
        className="brand"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          navigate("Visão geral");
        }}
      >
        <Logo size={132} />
      </a>
      <div className="workspace">
        <span className="workspace-icon">
          <Zap size={19} />
        </span>
        <div>
          Meu espaço<small>Seu foco começa aqui</small>
        </div>
        <ChevronDown size={15} />
      </div>
      <span className="nav-label">PRINCIPAL</span>
      <nav>
        {[
          { name: "Visão geral", icon: LayoutDashboard },
          { name: "Meus treinos", icon: Dumbbell },
          { name: "Catálogo", icon: BookOpen },
          { name: "Minha evolução", icon: TrendingUp },
          { name: "Lembretes", icon: Bell },
        ].map(({ name: label, icon: Icon }) => (
          <button
            key={label}
            className={page === label ? "nav-item active" : "nav-item"}
            onClick={() => navigate(label)}
          >
            <Icon size={19} />
            {label}
            {label === "Lembretes" && (
              <span className="nav-count">
                {reminders.filter((r) => r.active).length}
              </span>
            )}
          </button>
        ))}
      </nav>
      <span className="nav-label community-label">JUNTOS, MAIS FORTES</span>
      <button
        className="nav-item"
        onClick={() => {
          setMobile(false);
          setModal("inbox");
        }}
      >
        <Inbox size={19} />
        Treinos recebidos
      </button>
      <button
        className="nav-item"
        onClick={() => {
          setMobile(false);
          setModal("groups");
        }}
      >
        <Users size={19} />
        Grupos de treino
      </button>
      <div className="sidebar-bottom">
        <div className="motivation">
          <span>
            <Flame size={19} /> UM DIA DE CADA VEZ
          </span>
          <p>
            A única competição é com
            <br />
            quem você foi ontem.
          </p>
          <div className="mini-line" />
        </div>
        <button className="nav-item" onClick={() => setModal("help")}>
          <CircleHelp size={19} />
          Precisa de ajuda?
          <ArrowRight size={16} />
        </button>
        <button className="profile" onClick={() => setModal("login")}>
          <Avatar identity={profileId || name} variant={variants[profileId]} />{" "}
          <span>
            {name || "Atleta"}
            <small>Meu perfil</small>
          </span>
          <Settings2 size={18} />
        </button>
      </div>
    </SidebarContainer>
  );
}
