import { MotivationCardContainer } from "./MotivationCard.styles";
import { Dumbbell } from "lucide-react";
export function MotivationCard() {
  return (
    <MotivationCardContainer>
      <section className="quote-card">
        <span className="quote-symbol">“</span>
        <p>
          O resultado vem.
          <br />
          Mas primeiro,
          <br />
          <em>vem a constância.</em>
        </p>
        <span className="quote-footer">
          <span /> MANTENHA O MOVIMENTO
        </span>
        <Dumbbell className="quote-dumbbell" size={90} />
      </section>
    </MotivationCardContainer>
  );
}
