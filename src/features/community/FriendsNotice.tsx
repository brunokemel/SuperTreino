import { ArrowRight, Users } from "lucide-react";
import { useApp } from "../../state/AppContext";
export function FriendsNotice() {
  const { setModal } = useApp();
  return (
    <>
      <div className="modal-brand">
        <Users size={28} />
      </div>
      <span className="eyebrow">JUNTOS, MAIS FORTES</span>
      <h2>Sua equipe vem aí.</h2>
      <p>
        Treinos compartilhados, convites e desafios entre amigos estarão
        disponíveis após a integração com API e banco.
      </p>
      <div className="feature-note">
        <Users size={20} />
        <span>
          Por enquanto, cada pessoa pode personalizar seus treinos no próprio
          navegador.
        </span>
      </div>
      <button className="button primary" onClick={() => setModal(null)}>
        Continuar treinando
        <ArrowRight size={16} />
      </button>
    </>
  );
}
