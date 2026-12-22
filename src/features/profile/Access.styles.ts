import { styled } from "styled-components";

export const LoginPage = styled.main`
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: clamp(20px, 5vh, 60px) 22px;
  color: white;
  background:
    radial-gradient(ellipse at 50% -30%, #502913 0, transparent 55%), #0d0d0e;
  section {
    width: min(100%, 370px);
    min-width: 0;
  }
  img {
    margin: 0 auto;
    display: block;
    height: clamp(124px, 23vh, 186px);
    width: auto;
    max-width: 100%;
  }
  h1 {
    font:
      700 36px/1.1 "Barlow Condensed",
      sans-serif;
    text-align: center;
    margin: 18px 0 28px;
  }
  form,
  label {
    display: grid;
    gap: 10px;
  }
  form {
    gap: 20px;
  }
  label {
    font-size: 14px;
    font-weight: 600;
    color: #eee;
  }
  .field {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 14px;
    border: 1px solid #444;
    border-radius: 10px;
    background: #1b1b1e;
    color: #a9a9ac;
  }
  .field:focus-within {
    border-color: #ff803d;
    color: #ff803d;
  }
  input {
    background: transparent;
    border: 0;
    outline: none;
    color: white;
    font-size: 16px;
    width: 100%;
    height: 54px;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
  }
  .eye {
    background: none;
    color: inherit;
    padding: 10px 0 10px 8px;
  }
  button[type="submit"] {
    margin-top: 6px;
    height: 54px;
    border-radius: 10px;
    gap: 12px;
    background: #ff792f;
    color: #1a0b00;
    font-size: 16px;
    font-weight: 800;
  }
  button[type="submit"]:hover {
    background: #ff914c;
  }
  p {
    color: #ffb287;
    font-size: 14px;
  }
`;
