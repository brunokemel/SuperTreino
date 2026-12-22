import { Logo } from "../ui/Logo";

import { FooterContainer } from "./Footer.styles";
export function Footer() {
  return (
    <FooterContainer>
      {" "}
      <footer>
        <span className="footer-brand">
          <Logo size={64} />
        </span>
        <span>Construído com foco. Feito pra evoluir.</span>
        <span>
          Um treino de cada vez <span className="orange">↗</span>
        </span>
      </footer>
    </FooterContainer>
  );
}
