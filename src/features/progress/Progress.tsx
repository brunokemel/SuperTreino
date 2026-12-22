import { ArrowRight, Check, TrendingUp, Trophy } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { days } from "../../data/workouts";
import { ProgressContainer } from "./Progress.styles";
export function Progress() {
  const { history, navigate } = useApp();
  return (
    <ProgressContainer>
      <section className="standalone-panel">
        <div className="section-heading">
          <h2>
            <Trophy size={20} />
            Sua jornada
          </h2>
          <span className="tiny-tag">{history.length} TREINOS</span>
        </div>
        {history.length ? (
          [...history].reverse().map((h, i) => (
            <div className="history-row" key={`${h.date}-${i}`}>
              <span className="stat-icon">
                <Check size={20} />
              </span>
              <div>
                <strong>{days[h.day].title}</strong>
                <p>{new Date(h.date).toLocaleString("pt-BR")}</p>
              </div>
              <span className="status-pill">Concluído</span>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <TrendingUp size={40} />
            <h3>Seu primeiro capítulo começa agora.</h3>
            <p>Conclua um treino para acompanhar sua evolução aqui.</p>
            <button
              className="button primary"
              onClick={() => navigate("Meus treinos")}
            >
              Ver meus treinos
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </section>
    </ProgressContainer>
  );
}
