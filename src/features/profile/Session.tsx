import { Access } from "./Access";
import { useEffect, useState, type ReactNode } from "react";
import { loadAccount, request, sessionKey } from "../../services/api";
import { logout } from "../../services/auth";
import { setCatalog, type Catalog } from "../../data/workouts";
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
  const [account, setAccount] = useState<Account | null | undefined>(() =>
    typeof window === "undefined" || !sessionStorage.getItem(sessionKey)
      ? null
      : undefined,
  );
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    const token = sessionStorage.getItem(sessionKey);
    if (!token) return;
    async function start(token: string) {
      const user = await loadAccount(token);
      const catalog = await request<Catalog>(
        "/catalogo",
        "GET",
        undefined,
        token,
      );
      if (!active) return;
      setCatalog(catalog);

      if (active) setAccount(user);
    }
    start(token).catch((error) => {
      if (!active) return;
      if (error.message === "401") {
        sessionStorage.removeItem(sessionKey);
        setAccount(null);
      } else setFailed(true);
    });
    return () => {
      active = false;
    };
  }, []);
  if (account === null) return <Access />;
  if (account === undefined)
    return (
      <Message role="status">
        {failed ? (
          <>
            Não foi possível carregar o Super Treinos.
            <br />
            <button
              className="button primary"
              onClick={() => location.reload()}
            >
              Tentar novamente
            </button>
            {sessionStorage.getItem(sessionKey) && (
              <button className="button secondary" onClick={logout}>
                Sair
              </button>
            )}
          </>
        ) : (
          "Carregando treinos…"
        )}
      </Message>
    );
  return (
    <AccountContext.Provider value={account}>
      {children}
    </AccountContext.Provider>
  );
}
