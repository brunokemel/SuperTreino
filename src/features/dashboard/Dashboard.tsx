import { useApp } from "../../state/AppContext";
import { DashboardContainer } from "./Dashboard.styles";
import { Hero } from "./Hero";
import { StatsGrid } from "./StatsGrid";
import { WeekSchedule } from "./WeekSchedule";
import { RemindersPreview } from "./RemindersPreview";
import { MotivationCard } from "./MotivationCard";

export function Dashboard() {
  const { page } = useApp();
  return (
    <DashboardContainer>
      {page === "Visão geral" && (
        <>
          <Hero />
          <StatsGrid />
        </>
      )}
      <div className="content-columns">
        <WeekSchedule />
        <aside className="right-column">
          <RemindersPreview />
          <MotivationCard />
        </aside>
      </div>
    </DashboardContainer>
  );
}
