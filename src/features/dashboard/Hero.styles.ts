import { styled } from "styled-components";
export const HeroContainer = styled.div`
  .hero {
    height: 303px;
    border-radius: 9px;
    background-size: cover;
    background-position: center 54%;
    position: relative;
    overflow: hidden;
    margin-bottom: 20px;
  }
  .hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, #111a1540, transparent 50%);
    pointer-events: none;
  }
  .hero-content {
    position: relative;
    z-index: 1;
    padding: 30px 33px;
  }
  .hero-tag {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 7px;
    font-weight: 500;
    letter-spacing: 1.7px;
    color: #d4daca;
  }
  .hero-tag > span {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #fa8750;
    box-shadow: 0 0 10px #f3834b66;
  }
  .hero h2 {
    font-family: "Barlow Condensed", sans-serif;
    font-weight: 700;
    font-size: 46px;
    line-height: 0.99;
    letter-spacing: -0.5px;
    color: #f4f4ec;
    margin-top: 18px;
  }
  .hero h2 span {
    color: #ff8b51;
  }
  .hero p {
    font-size: 10px;
    line-height: 1.8;
    color: #a7b09d;
    margin-top: 13px;
  }
  .hero .button {
    font-size: 10px;
    min-height: 36px;
    padding: 10px 14px;
    margin-top: 19px;
  }
  .hero-caption {
    display: flex;
    align-items: center;
    gap: 10px;
    position: absolute;
    right: 25px;
    bottom: 24px;
    color: #e5eadb;
    font-size: 7px;
    letter-spacing: 2px;
    z-index: 1;
  }
  .caption-line {
    width: 29px;
    height: 1px;
    background: #ed8a50;
  }
  .hero-number {
    position: absolute;
    right: 25px;
    top: 24px;
    color: #dbe3cf99;
    font-size: 8px;
    letter-spacing: 2px;
  }
  @media (min-width: 1450px) {
    .hero {
      height: 330px;
    }
    .hero-content {
      padding: 35px 40px;
    }
    .hero h2 {
      font-size: 55px;
    }
    .hero p {
      font-size: 11px;
    }
  }
  @media (max-width: 1150px) {
    .hero h2 {
      font-size: 44px;
    }
  }
  @media (max-width: 1000px) {
    .hero-caption {
      display: none;
    }
  }
  @media (max-width: 600px) {
    .hero {
      height: 305px;
      background-position: 63% center;
    }
    .hero-content {
      padding: 26px 23px;
    }
    .hero h2 {
      font-size: 43px;
    }
    .hero p {
      max-width: 250px;
      font-size: 9px;
    }
    .hero-tag {
      font-size: 6px;
      letter-spacing: 1.25px;
    }
    .hero-number {
      font-size: 6px;
      right: 16px;
    }
  }
`;
