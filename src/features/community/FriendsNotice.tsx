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
      <p>Convites e desafios entre amigos ainda não estão disponíveis.</p>
      <div className="feature-note">
        <Users size={20} />
        <span>
          Cada pessoa pode entrar na própria conta para personalizar seus
          treinos.
        </span>
      </div>
      <button className="button primary" onClick={() => setModal(null)}>
        Continuar treinando
        <ArrowRight size={16} />
      </button>
    </>
  );
}
