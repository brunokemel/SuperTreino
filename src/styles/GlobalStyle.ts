import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; background: ${({ theme }) => theme.colors.background}; color: ${({ theme }) => theme.colors.ink}; font-family: ${({ theme }) => theme.fonts.body}; font-size: 13px; -webkit-font-smoothing: antialiased; }
  button, input, select { font: inherit; }
  button, a { -webkit-tap-highlight-color: transparent; }
  button { cursor: pointer; }
  button { color: inherit; }
  button:disabled { cursor: not-allowed; opacity: .45; }
  a { color: inherit; text-decoration: none; }
  button, input, select, a { outline-offset: 4px; }
  :focus-visible { outline: 2px solid ${({ theme }) => theme.colors.orange}; }
  input, select { min-width: 0; }
  img { display: block; max-width: 100%; object-fit: cover; }
  h1, h2, h3, p { margin: 0; }
  button { transition: background .18s, color .18s, border-color .18s, transform .18s; }
  ::selection { background: #ffd6c0; color: #252823; }
  .orange { color: ${({ theme }) => theme.colors.orange}; }
  .button { min-height: 42px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 11px 18px; font-weight: 650; font-size: 12px; border: 1px solid transparent; border-radius: 6px; white-space: nowrap; }
  .button.primary { background: ${({ theme }) => theme.colors.orange}; color: white; }
  .button.primary:hover:not(:disabled) { background: ${({ theme }) => theme.colors.orangeDark}; transform: translateY(-1px); }
  .button.secondary { background: white; border-color: #dfe3da; }
  .button.secondary:hover { border-color: #f46b35; color: #df602f; }
  .button.compact { min-height: 36px; padding: 8px 13px; font-size: 11px; }
  .text-button { display: inline-flex; align-items: center; gap: 7px; background: none; border: 0; padding: 0; color: #dd612e; font-size: 11px; font-weight: 650; }
  .text-button:hover { color: #a54019; }
  .text-button.muted { color: #71776c; }
  .icon-button { display: inline-flex; align-items: center; justify-content: center; background: transparent; border: 0; padding: 6px; color: #83877e; border-radius: 4px; }
  .icon-button:hover { background: #fff0e8; color: #e6622f; }
  .eyebrow { display: flex; align-items: center; gap: 7px; color: #8d9285; font-size: 9px; font-weight: 650; letter-spacing: 1.6px; }
  .eyebrow > span { width: 5px; height: 5px; border-radius: 50%; background: #f46b35; }
  .section-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 19px; }
  .section-heading h2 { display: flex; align-items: center; gap: 10px; font-size: 17px; letter-spacing: -.55px; font-weight: 700; }
  .section-heading p { margin-top: 6px; color: #96998f; font-size: 11px; }
  .tiny-tag { display: inline-flex; align-items: center; color: #dc6d40; background: #fceee5; padding: 4px 6px; border-radius: 3px; font-size: 8px; font-weight: 700; letter-spacing: .6px; white-space: nowrap; }
  .tiny-tag.neutral { color: #919587; background: #eef0e9; }
  .avatar { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 37px; height: 37px; border-radius: 50%; background: #f9d7bd; color: #815737; font-size: 14px; font-weight: 700; border: 3px solid #ffffff13; }
  .avatar.small { width: 31px; height: 31px; border: 2px solid white; box-shadow: 0 0 0 1px #eadacb; font-size: 11px; }
  .toggle { width: 31px; height: 18px; border-radius: 14px; border: 0; padding: 3px; background: #dfe3d9; flex-shrink: 0; }
  .toggle span { display: block; width: 12px; height: 12px; background: white; border-radius: 50%; transition: transform .2s; box-shadow: 0 1px 2px #0001; }
  .toggle.on { background: #f46b35; }
  .toggle.on span { transform: translateX(13px); }
  .empty-state { padding: 65px 20px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; color: #8a9282; }
  .empty-state h3 { color: #292f26; font-size: 20px; }
  .empty-state .button { margin-top: 10px; }
  .standalone-panel { background: white; padding: 28px; border: 1px solid #e5e8df; border-radius: 9px; min-height: 330px; }
  .stat-icon { display: inline-flex; align-items: center; justify-content: center; color: #df7747; background: #fdf0e6; border-radius: 7px; width: 36px; height: 36px; flex-shrink: 0; }
  @media (max-width: 600px) { .section-heading { align-items: flex-start; } .section-heading h2 { font-size: 16px; flex-wrap: wrap; gap: 6px; } .section-heading > .text-button { font-size: 10px; flex-shrink: 0; margin-top: 4px; } .standalone-panel { padding: 19px; } }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
`;
