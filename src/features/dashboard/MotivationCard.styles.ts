import { styled } from "styled-components";
export const MotivationCardContainer = styled.div`
  .quote-card {
    position: relative;
    overflow: hidden;
    background: #edf0e6;
    border: 1px solid #e1e6d5;
    border-radius: 7px;
    min-height: 175px;
    padding: 15px 20px 19px;
  }
  .quote-symbol {
    font-size: 47px;
    font-family: Georgia, serif;
    color: #b3bd9e;
    line-height: 0.9;
    display: block;
  }
  .quote-card p {
    font-family: "Barlow Condensed", sans-serif;
    font-size: 26px;
    font-weight: 600;
    line-height: 1.1;
    color: #535f42;
    position: relative;
    z-index: 1;
  }
  .quote-card em {
    font-style: normal;
    color: #a36d42;
  }
  .quote-footer {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #9ca78a;
    font-size: 6px;
    font-weight: 600;
    letter-spacing: 1.3px;
    margin-top: 18px;
    position: relative;
    z-index: 1;
  }
  .quote-footer > span {
    height: 1px;
    width: 16px;
    background: #a9b58f;
  }
  .quote-dumbbell {
    position: absolute;
    bottom: 10px;
    right: -19px;
    transform: rotate(-35deg);
    color: #dce2d0;
    stroke-width: 1;
  }
  @media (max-width: 1000px) {
    .quote-card {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  }
  @media (max-width: 600px) {
    .quote-card {
      padding: 15px;
    }
    .quote-card p {
      font-size: 25px;
    }
    .quote-footer {
      font-size: 5px;
      letter-spacing: 1px;
    }
  }
`;
