import { styled } from "styled-components";
export const FooterContainer = styled.div`
  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-top: 37px;
    padding: 23px 0;
    border-top: 1px solid #e3e7dd;
    color: #a0a795;
    font-size: 9px;
  }
  .footer-brand {
    font-family: "Barlow Condensed", sans-serif;
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.7px;
    color: #838e77;
  }
  @media (max-width: 600px) {
    footer {
      flex-wrap: wrap;
      justify-content: center;
      gap: 11px;
    }
    footer > span:nth-child(2) {
      display: none;
    }
  }
`;
