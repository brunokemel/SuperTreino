import { styled } from "styled-components";
export const Launch = styled.button<{ $cover: boolean }>`
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  background: ${(p) => (p.$cover ? "#fff" : "transparent")};
  color: #b44514;
  ${(p) => (p.$cover ? "width:100%;height:100%;position:relative;" : "margin:6px 0 8px 36px;")}
  span {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    font-weight: 650;
    ${(p) => (p.$cover ? "position:absolute;bottom:9px;right:8px;background:#191919ec;color:white;border-radius:20px;padding:6px 9px;z-index:1;" : "")}
  }
  &:hover span {
    color: #f77a40;
  }
  && img {
    object-fit: contain;
    filter: none;
  }
`;
export const Viewer = styled.dialog`
  padding: 0;
  border: 0;
  border-radius: 16px;
  width: min(440px, 90vw);
  background: white;
  color: #202020;
  &::backdrop {
    background: #101010bb;
  }
  header,
  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    font-size: 15px;
  }
  button {
    background: none;
    border: none;
    display: flex;
  }
  && img,
  video {
    display: block;
    width: 100%;
    max-height: 60dvh;
    object-fit: contain;
    filter: none;
    transform: none !important;
  }
  a {
    color: #aa4619;
    font-size: 13px;
    background: #fff2ea;
  }
  p {
    padding: 20px;
  }
`;
