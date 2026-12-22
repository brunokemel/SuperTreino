import { styled } from "styled-components";
export const StatsGridContainer = styled.div`
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin-bottom: 34px;
  }
  @media (max-width: 1150px) {
    .stats-grid {
      gap: 10px;
    }
  }
  @media (max-width: 600px) {
    .stats-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 28px;
    }
  }
`;
