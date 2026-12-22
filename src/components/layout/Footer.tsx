import { Dumbbell } from "lucide-react";
import { FooterContainer } from "./Footer.styles";
export function Footer() {
  return (
    <FooterContainer>
      {" "}
      <footer>
        <span className="footer-brand">
          <Dumbbell size={16} />
          SUPER TREINOS
        </span>
        <span>Construído com foco. Feito pra evoluir.</span>
        <span>
          Um treino de cada vez <span className="orange">↗</span>
        </span>
      </footer>
    </FooterContainer>
  );
}
