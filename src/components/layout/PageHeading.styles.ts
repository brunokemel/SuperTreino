import { styled } from "styled-components";
export const HeadingContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 27px;
  gap: 15px;
  h1 {
    font-size: 31px;
    letter-spacing: -1.25px;
    font-weight: 700;
    line-height: 1.2;
    margin-top: 10px;
  }
  p {
    font-size: 11px;
    margin-top: 9px;
    color: #8c9382;
  }
  .heading-button {
    margin-top: 15px;
    font-size: 10px;
    padding: 10px 14px;
    min-height: 36px;
  }
  @media (max-width: 600px) {
    flex-wrap: wrap;
    margin-bottom: 23px;
    h1 {
      font-size: 28px;
    }
    .eyebrow {
      font-size: 7px;
      letter-spacing: 1.25px;
    }
    .heading-button {
      margin-top: 0;
      font-size: 10px;
    }
  }
`;
