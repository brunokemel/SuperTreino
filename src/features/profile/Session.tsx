import { useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/auth-js";
import { auth } from "../../services/auth";
import { profileRequest } from "../../services/api";
import { AccountContext, type Account } from "../../state/Account";
import { styled } from "styled-components";

const Message = styled.main`
  padding: 15vh 24px;
  text-align: center;
  button {
    margin: 16px 6px;
  }
`;
export function Session({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(
    auth ? undefined : null,
  );
  const [account, setAccount] = useState<Account | null>(null);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const sub = auth?.onAuthStateChange((_, session) =>
      setUser(session?.user ?? null),
    );
    return () => sub?.data.subscription.unsubscribe();
  }, []);
  const id = user?.id,
    email = user?.email;
  const label = user?.user_metadata?.treinos_name;
  useEffect(() => {
    if (!id || !email) {
      setAccount(null);
      return;
    }
    let active = true;
    setFailed(false);
    profileRequest(id)
      .then((result) => {
        if (active)
          setAccount({
            id,
            email,
            initialName: (
              (typeof label === "string" && label.trim()) ||
              email.split("@")[0]
            ).slice(0, 40),
            ...result,
          });
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [id, email, label, retry]);
  if (user === null)
    return (
      <AccountContext.Provider key="guest" value={null}>
        {children}
      </AccountContext.Provider>
    );
  if (!account || account.id !== id || account.email !== email)
    return (
      <Message role="status">
        {failed ? (
          <>
            Não foi possível carregar seus treinos.
            <br />
            <button
              className="button primary"
              onClick={() => setRetry((r) => r + 1)}
            >
              Tentar novamente
            </button>
            <button
              className="button secondary"
              onClick={() => auth?.signOut({ scope: "local" })}
            >
              Sair
            </button>
          </>
        ) : (
          "Carregando perfil…"
        )}
      </Message>
    );
  return (
    <AccountContext.Provider key={account.id} value={account}>
      {children}
    </AccountContext.Provider>
  );
}
