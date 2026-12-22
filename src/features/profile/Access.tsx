import { Loading } from "./Loading";
import { Logo } from "../../components/ui/Logo";
import { useState } from "react";
import { login } from "../../services/auth";
import { LoginPage } from "./Access.styles";
import { UserRound, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
export function Access({
  onLogin,
}: {
  onLogin: (result: Awaited<ReturnType<typeof login>>) => void;
}) {
  const [username, setUsername] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  if (busy) return <Loading stage={0} />;
  return (
    <LoginPage>
      <section>
        <Logo size={180} />
        <h1>Entrar na sua conta</h1>
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            if (busy) return;
            const data = new FormData(event.currentTarget);
            setBusy(true);
            setMessage("");
            try {
              onLogin(
                await login(
                  String(data.get("login")).trim(),
                  String(data.get("password")),
                ),
              );
            } catch (error) {
              const code = error instanceof Error ? error.message : "";
              setMessage(
                code === "401"
                  ? "Usuário ou senha incorretos."
                  : code === "429"
                    ? "Muitas tentativas. Aguarde um minuto."
                    : code === "403"
                      ? "Endereço do site não autorizado."
                      : "Não foi possível entrar. Tente novamente.",
              );
              setBusy(false);
            }
          }}
        >
          <label>
            Usuário
            <span className="field">
              <UserRound size={20} />
              <input
                placeholder="Seu usuário"
                name="login"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                autoComplete="username"
                autoCapitalize="none"
                maxLength={32}
              />
            </span>
          </label>
          <div>
            <label htmlFor="password" style={{ marginBottom: 10 }}>
              Senha
            </label>
            <div className="field">
              <LockKeyhole size={20} />
              <input
                id="password"
                placeholder="Sua senha"
                name="password"
                type={visible ? "text" : "password"}
                required
                autoComplete="current-password"
              />
              <button
                className="eye"
                type="button"
                aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          {message && <p role="alert">{message}</p>}
          <button type="submit" disabled={busy}>
            {busy ? "Entrando…" : "Entrar"}
            <ArrowRight size={20} />
          </button>
        </form>
      </section>
    </LoginPage>
  );
}
