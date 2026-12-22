import { styled } from "styled-components";

export const AppShell = styled.div`
  min-height: 100vh;
`;
export const MainShell = styled.div`
  margin-left: 236px;
  @media (min-width: 1600px) {
    margin-left: 252px;
  }
  @media (max-width: 1000px) {
    margin-left: 205px;
  }
  @media (max-width: 800px) {
    margin-left: 0;
  }
`;
export const MainContent = styled.main`
  padding: 32px 38px 0;
  max-width: 1530px;
  margin: 0 auto;
  @media (min-width: 1600px) {
    padding: 38px 55px 0;
  }
  @media (max-width: 1200px) {
    padding: 27px 25px 0;
  }
  @media (max-width: 600px) {
    padding: 25px 18px 0;
  }
`;
export const SidebarOverlay = styled.div`
  display: none;
  @media (max-width: 800px) {
    display: block;
    position: fixed;
    inset: 0;
    background: #10181090;
    z-index: 19;
    backdrop-filter: blur(3px);
  }
`;
export const Toast = styled.div`
  position: fixed;
  bottom: 28px;
  left: calc(50% + 100px);
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: calc(100vw - 35px);
  width: max-content;
  padding: 16px 20px;
  border-radius: 9px;
  background: #202c22;
  color: white;
  box-shadow: 0 8px 35px #0003;
  font-size: 13px;
  > svg {
    color: #ff9663;
    flex-shrink: 0;
  }
  button {
    border: 0;
    background: none;
    display: flex;
    color: #ffffff99;
    padding: 3px;
  }
  @media (max-width: 800px) {
    left: 50%;
  }
`;
