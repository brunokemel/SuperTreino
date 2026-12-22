import { Loading } from "./Loading";
import { Access } from "./Access";
import { useEffect, useState, type ReactNode } from "react";
import {
  loadAccount,
  sessionKey,
  type ProfileResponse,
} from "../../services/api";
import { logout } from "../../services/auth";
import { setCatalog } from "../../data/workouts";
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
  const [initial, setInitial] = useState<ProfileResponse>();
  const [stage, setStage] = useState<1 | 2>(1);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    const token = sessionStorage.getItem(sessionKey);
    if (!token || account !== undefined) return;
    async function start(token: string) {
      const { user, catalog } = await loadAccount(token, initial, () => {
        if (active) setStage(2);
      });
      if (!active) return;
      setCatalog(catalog);

      setAccount(user);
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
  }, [initial, account]);
  if (account === null)
    return (
      <Access
        onLogin={({ perfil, catalogo }) => {
          setInitial(perfil ? { ...perfil, catalogo } : undefined);
          setAccount(undefined);
        }}
      />
    );
  if (account === undefined && !failed) return <Loading stage={stage} />;
  if (account === undefined)
    return (
      <Message role="status">
        Não foi possível carregar o Super Treinos.
        <br />
        <button className="button primary" onClick={() => location.reload()}>
          Tentar novamente
        </button>
        {sessionStorage.getItem(sessionKey) && (
          <button className="button secondary" onClick={logout}>
            Sair
          </button>
        )}
      </Message>
    );
  return (
    <AccountContext.Provider value={account}>
      {children}
    </AccountContext.Provider>
  );
}
