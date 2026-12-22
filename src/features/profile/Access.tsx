import { Logo } from "../../components/ui/Logo";
import { useState } from "react";
import { auth } from "../../services/auth";
import { useApp } from "../../state/AppContext";
export function Access() {
  const { setModal } = useApp();
  const [create, setCreate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <>
      <Logo size={104} />
      <h2>{create ? "Criar conta" : "Entrar"}</h2>
      <p>
        Seus treinos e seu avatar em qualquer dispositivo. O modo visitante
        salva apenas neste navegador.
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!auth || busy) return;
          const form = new FormData(e.currentTarget);
          const email = String(form.get("email")).trim(),
            password = String(form.get("password"));
          setBusy(true);
          setMessage("");
          try {
            const result = create
              ? await auth.signUp({
                  email,
                  password,
                  options: {
                    emailRedirectTo: window.location.origin,
                    data: { treinos_name: String(form.get("name")).trim() },
                  },
                })
              : await auth.signInWithPassword({ email, password });
            if (result.error)
              setMessage(
                create
                  ? "Não foi possível cadastrar. Confira os dados ou tente entrar."
                  : "Confira o e-mail, a senha e a confirmação da conta.",
              );
            else if (!result.data.session)
              setMessage(
                "Confira seu e-mail para confirmar a conta e depois entre.",
              );
          } catch {
            setMessage("Falha de conexão. Tente novamente.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {create && (
          <label>
            Seu nome
            <input
              required
              name="name"
              maxLength={40}
              autoComplete="given-name"
            />
          </label>
        )}
        <label>
          E-mail
          <input required name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Senha
          <input
            required
            name="password"
            minLength={create ? 8 : 1}
            type="password"
            autoComplete={create ? "new-password" : "current-password"}
          />
        </label>
        {message && <p role="alert">{message}</p>}
        <button className="button primary" disabled={busy}>
          {busy ? "Aguarde…" : create ? "Cadastrar" : "Entrar"}
        </button>
        <button
          className="text-button"
          type="button"
          disabled={busy}
          onClick={() => {
            setCreate(!create);
            setMessage("");
          }}
        >
          {create ? "Já tenho uma conta" : "Criar conta"}
        </button>
        <button
          className="text-button"
          type="button"
          onClick={() => setModal(null)}
        >
          Continuar como visitante
        </button>
      </form>
    </>
  );
}
