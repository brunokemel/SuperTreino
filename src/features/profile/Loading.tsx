import { styled, keyframes } from "styled-components";
import { Check, Dumbbell, UserRound, LockKeyhole } from "lucide-react";
import { Logo } from "../../components/ui/Logo";
import { LoginPage } from "./Access.styles";

const slide = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(330%); }
`;
const Screen = styled(LoginPage)`
  section {
    text-align: center;
  }
  h1 {
    margin-bottom: 22px;
  }
  .track {
    height: 4px;
    background: #ffffff21;
    border-radius: 4px;
    overflow: hidden;
  }
  .track::after {
    content: "";
    display: block;
    height: 100%;
    width: 32%;
    background: #f46b35;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${slide} 1.4s ease-in-out infinite;
    }
  }
  ol {
    list-style: none;
    padding: 0;
    margin: 24px 0;
    display: flex;
    justify-content: space-around;
  }
  li {
    display: grid;
    justify-items: center;
    gap: 8px;
    font-size: 13px;
    color: #aba9a7;
  }
  li[aria-current] {
    color: white;
  }
  li[aria-current] svg {
    color: #ff854e;
  }
  li.done svg {
    color: #a5d982;
  }
`;
const stages = [
  ["Acesso", "Entrando na sua conta…", LockKeyhole],
  ["Perfil", "Preparando seus treinos…", UserRound],
  ["Catálogo", "Carregando exercícios…", Dumbbell],
] as const;
export function Loading({ stage }: { stage: 0 | 1 | 2 }) {
  return (
    <Screen>
      <section role="status">
        <Logo size={160} />
        <h1>{stages[stage][1]}</h1>
        <div className="track" />
        <ol>
          {stages.map(([name, , Icon], i) => (
            <li
              key={name}
              aria-current={stage === i ? "step" : undefined}
              className={i < stage ? "done" : ""}
            >
              {i < stage ? <Check /> : <Icon />}
              {name}
            </li>
          ))}
        </ol>
      </section>
    </Screen>
  );
}
