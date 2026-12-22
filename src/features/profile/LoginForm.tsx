import { Access } from "./Access";
import { auth } from "../../services/auth";
import { Avatar, jerseys, profileKey } from "./Avatar";
import { useState } from "react";
import { ArrowRight, LogOut } from "lucide-react";
import { useApp } from "../../state/AppContext";
export function LoginForm() {
  const {
    account,
    sync,
    name,
    setName,
    profileId,
    setProfileId,
    variants,
    setVariants,
    setModal,
    setNotice,
  } = useApp();
  const [loginName, setLoginName] = useState(name);
  const [loginEmail, setLoginEmail] = useState(profileId);
  const key = loginEmail.trim().toLowerCase();
  const [choices, setChoices] = useState<Record<string, number>>({});
  const variant = choices[key] ?? variants[key] ?? choices[""];

  if (auth && !account) return <Access />;
  return (
    <>
      <Avatar identity={key || loginName} size={108} variant={variant} />
      <div style={{ display: "flex", gap: 9, margin: "15px 0 22px" }}>
        {jerseys.map((color, i) => (
          <button
            key={color}
            aria-label={
              "Camisa " +
              ["laranja", "azul", "roxa", "verde", "rosa", "preta"][i]
            }
            aria-pressed={variant === i}
            style={{
              background: color,
              border: "2px solid white",
              borderRadius: "50%",
              width: 27,
              height: 27,
              outline: variant === i ? "2px solid #222" : undefined,
            }}
            onClick={() => setChoices({ ...choices, [key]: i })}
          />
        ))}
      </div>
      <span className="eyebrow">SEU PRÓXIMO NÍVEL</span>
      <h2>{name ? "Seu espaço, seu ritmo." : "Bora fazer acontecer."}</h2>
      <p>Escolha a cor da camisa. O avatar é vinculado ao e-mail.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!loginName.trim()) return;
          setProfileId(key);
          if (variant !== undefined)
            setVariants({ ...variants, [key]: variant });
          setName(loginName.trim());
          setModal(null);
          setNotice(
            account
              ? "Perfil atualizado."
              : "Perfil local atualizado. Bora treinar!",
          );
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
            readOnly={!!account}
            type="email"
            required
            autoComplete="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="voce@email.com"
          />
        </label>
        <button className="button primary" type="submit">
          {account ? "Salvar perfil" : "Entrar na demonstração"}
          <ArrowRight size={17} />
        </button>
      </form>
      <p className="form-note">
        {account ? "Perfil conectado. " : "Perfil local de demonstração. "}
        {key && (
          <>
            Arquivo do rosto <code>{profileKey(key)}.webp</code>
          </>
        )}
      </p>
      {name && (
        <button
          disabled={sync.status === "pending"}
          className="text-button"
          onClick={() => {
            if (account) {
              void auth?.signOut({ scope: "local" });
              return;
            }
            setName("");
            setProfileId("");
            setModal(null);
          }}
        >
          <LogOut size={15} />
          {account ? "Sair da conta" : "Sair do perfil local"}
        </button>
      )}
    </>
  );
}
