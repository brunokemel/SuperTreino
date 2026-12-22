import { styled } from "styled-components";
export const DashboardContainer = styled.div`
  .content-columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 243px;
    gap: 24px;
  }
  .right-column {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  @media (min-width: 1450px) {
    .content-columns {
      grid-template-columns: minmax(0, 1fr) 280px;
      gap: 25px;
    }
  }
  @media (max-width: 1150px) {
    .content-columns {
      grid-template-columns: minmax(0, 1fr) 210px;
      gap: 17px;
    }
    .tiny-tag {
      font-size: 6px;
    }
    .section-heading h2 {
      font-size: 15px;
    }
    .section-heading p {
      font-size: 10px;
    }
  }
  @media (max-width: 1000px) {
    .content-columns {
      grid-template-columns: minmax(0, 1fr);
    }
    .right-column {
      display: grid;
      grid-template-columns: 1fr 1fr;
      margin-top: 4px;
    }
  }
  @media (max-width: 600px) {
    .section-heading h2 {
      font-size: 16px;
    }
    .right-column {
      gap: 12px;
    }
  }
`;
