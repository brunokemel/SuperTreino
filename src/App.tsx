import { AppContext } from "./state/AppContext";
import { useAppState } from "./state/useAppState";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { PageHeading } from "./components/layout/PageHeading";
import { Footer } from "./components/layout/Footer";
import { AppModal } from "./components/ui/AppModal";
import { Dashboard } from "./features/dashboard/Dashboard";
import { Catalog } from "./features/catalog/Catalog";
import { Reminders } from "./features/reminders/Reminders";
import { Progress } from "./features/progress/Progress";
import {
  AppShell,
  MainShell,
  MainContent,
  SidebarOverlay,
  Toast,
} from "./App.styles";
import { Check, X } from "lucide-react";

export default function App() {
  const state = useAppState();
  const { page, mobile, setMobile, notice, setNotice, modal } = state;
  return (
    <AppContext.Provider value={state}>
      <AppShell>
        <Sidebar />
        {mobile && <SidebarOverlay onClick={() => setMobile(false)} />}
        <MainShell>
          <Header />
          {state.account && (
            <div
              role="status"
              style={{ textAlign: "right", padding: "8px 24px", fontSize: 12 }}
            >
              {state.sync.status === "saved" ? (
                "Sincronizado"
              ) : state.sync.status === "pending" ? (
                "Salvando…"
              ) : state.sync.status === "conflict" ? (
                <>
                  Outra sessão alterou o perfil.{" "}
                  <button
                    className="text-button"
                    onClick={() => location.reload()}
                  >
                    Descartar alterações locais e recarregar
                  </button>
                </>
              ) : (
                <>
                  Alterações não salvas.{" "}
                  <button
                    className="text-button"
                    onClick={state.sync.retrySave}
                  >
                    Tentar novamente
                  </button>
                </>
              )}
            </div>
          )}
          <MainContent>
            <PageHeading />
            {(page === "Visão geral" || page === "Meus treinos") && (
              <Dashboard />
            )}
            {(page === "Visão geral" || page === "Catálogo") && <Catalog />}
            {page === "Lembretes" && <Reminders />}
            {page === "Minha evolução" && <Progress />}
            <Footer />
          </MainContent>
        </MainShell>
        {notice && (
          <Toast role="status">
            <Check size={19} />
            {notice}
            <button aria-label="Fechar aviso" onClick={() => setNotice("")}>
              <X size={16} />
            </button>
          </Toast>
        )}
        {modal && <AppModal />}
      </AppShell>
    </AppContext.Provider>
  );
}
