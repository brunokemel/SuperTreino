import { Settings2 } from "lucide-react";
import { useApp } from "../../state/AppContext";
import { HeadingContainer } from "./PageHeading.styles";
export function PageHeading() {
  const { page, name, setModal, navigate } = useApp();
  return (
    <HeadingContainer>
      <div>
        <div className="eyebrow">
          <span /> CONSISTÊNCIA CONSTRÓI RESULTADOS
        </div>
        <h1>
          {page === "Visão geral" ? (
            <>
              Bora treinar, {name ? name.split(" ")[0] : "atleta"}
              <span className="orange">.</span>
            </>
          ) : (
            page
          )}
          <span className="heading-dot" />
        </h1>
        <p>
          {page === "Visão geral"
            ? "Seu plano está pronto. O próximo passo é seu."
            : page === "Meus treinos"
              ? "Uma semana organizada. Um objetivo de cada vez."
              : page === "Catálogo"
                ? "Encontre o exercício certo para o seu próximo treino."
                : page === "Lembretes"
                  ? "Crie o hábito. A gente te dá aquele empurrão."
                  : "Cada treino conta. Acompanhe a sua jornada."}
        </p>
      </div>
      <button
        className="button secondary heading-button"
        onClick={() => {
          navigate("Meus treinos");
          setModal("edit");
        }}
      >
        <Settings2 size={16} />
        Personalizar divisão
      </button>
    </HeadingContainer>
  );
}
