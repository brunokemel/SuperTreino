import { useState } from "react";
import { ArrowRight, Dumbbell, LogOut } from "lucide-react";
import { useApp } from "../../state/AppContext";
export function LoginForm() {
  const { name, setName, setModal, setNotice } = useApp();
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");

  return (
    <>
      <div className="modal-brand">
        <Dumbbell size={30} />
      </div>
      <span className="eyebrow">SEU PRÓXIMO NÍVEL</span>
      <h2>{name ? "Seu espaço, seu ritmo." : "Bora fazer acontecer."}</h2>
      <p>Acesse sua experiência local de demonstração.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setName(loginName.trim());
          setModal(null);
          setNotice("Perfil local atualizado. Bora treinar!");
        }}
      >
        <label>
          Seu nome
          <input
            required
            maxLength={40}
            autoComplete="given-name"
            value={loginName}
            onChange={(e) => setLoginName(e.target.value)}
            placeholder={name || "Como podemos te chamar?"}
          />
        </label>
        <label>
          E-mail
          <input
            type="email"
            required
            autoComplete="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="voce@email.com"
          />
        </label>
        <button className="button primary" type="submit">
          Entrar na demonstração
          <ArrowRight size={17} />
        </button>
      </form>
      <p className="form-note">
        Sem autenticação real nesta etapa. Dados ficam neste navegador; contas e
        sincronização dependem do backend.
      </p>
      {name && (
        <button
          className="text-button"
          onClick={() => {
            setName("");
            setModal(null);
          }}
        >
          <LogOut size={15} />
          Sair do perfil local
        </button>
      )}
    </>
  );
}
