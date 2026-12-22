import { HeroContainer } from "./Hero.styles";
import { ArrowRight } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { gym } from "../../data/workouts";
export function Hero() {
  const { setModal, setCompleted, setSeconds } = useApp();
  return (
    <HeroContainer>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, #121716 0%, #121716e8 30%, #12171615 100%), url(${gym})`,
        }}
      >
        <div className="hero-content">
          <span className="hero-tag">
            <span /> SEU COMPROMISSO COM VOCÊ
          </span>
          <h2>
            NÃO É SÓ TREINO.
            <br />É A SUA <span>EVOLUÇÃO.</span>
          </h2>
          <p>
            Mais foco. Mais constância. Mais você.
            <br />
            Transforme o esforço de hoje no resultado de amanhã.
          </p>
          <button
            className="button primary"
            onClick={() => {
              setCompleted([]);
              setSeconds(0);
              setModal("workout");
            }}
          >
            Começar meu treino
            <ArrowRight size={17} />
          </button>
        </div>
        <div className="hero-caption">
          <span className="caption-line" /> SUPERE SEUS LIMITES
        </div>
        <span className="hero-number">01 / 05</span>
      </section>
    </HeroContainer>
  );
}
