import { StatsGridContainer } from "./StatsGrid.styles";
import { Dumbbell, Flame, Target, Timer } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { Stat } from "../../components/ui/Stat";
export function StatsGrid() {
  const { history } = useApp();
  return (
    <StatsGridContainer>
      <div className="stats-grid">
        <Stat
          icon={<Dumbbell size={21} />}
          label="Treinos concluídos"
          value={String(history.length).padStart(2, "0")}
          extra="Sua jornada até aqui"
        />
        <Stat
          icon={<Flame size={21} />}
          label="Dias de treino"
          value={String(
            new Set(history.map((h) => h.date.slice(0, 10))).size,
          ).padStart(2, "0")}
          extra="Cada dia faz a diferença"
        />
        <Stat
          icon={<Timer size={21} />}
          label="Foco da semana"
          value="5"
          suffix="dias"
          extra="Uma divisão feita pra você"
        />
        <Stat
          icon={<Target size={21} />}
          label="Meta da semana"
          value={`${Math.min(5, history.filter((h) => Date.now() - new Date(h.date).getTime() < 7 * 86400000).length)}/5`}
          extra="Continue no seu ritmo"
          progress={Math.min(
            100,
            history.filter(
              (h) => Date.now() - new Date(h.date).getTime() < 7 * 86400000,
            ).length * 20,
          )}
        />
      </div>
    </StatsGridContainer>
  );
}
