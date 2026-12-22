import type React from "react";
import { StatContainer } from "./Stat.styles";
export function Stat({
  icon,
  label,
  value,
  suffix,
  extra,
  progress,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
  extra: string;
  progress?: number;
}) {
  return (
    <StatContainer>
      <div className="stat-top">
        <span>{label}</span>
        <span className="stat-icon">{icon}</span>
      </div>
      <div className="stat-value">
        {value}
        <small>{suffix}</small>
      </div>
      <div className="stat-extra">
        {progress !== undefined ? (
          <div className="stat-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        ) : (
          <span className="stat-extra-dot" />
        )}
        {extra}
      </div>
    </StatContainer>
  );
}
