import { styled } from "styled-components";
export const StatContainer = styled.div`
  border: 1px solid #e6e9df;
  background: #fff;
  border-radius: 7px;
  padding: 16px 17px;
  .stat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: #818a77;
    font-size: 10px;
  }
  .stat-icon {
    width: 30px;
    height: 30px;
    background: #fcf2e9;
    border-radius: 6px;
    color: #da8858;
  }
  .stat-icon svg {
    width: 17px;
  }
  .stat-value {
    font-size: 29px;
    letter-spacing: -1px;
    font-weight: 650;
    margin-top: 6px;
    line-height: 1.2;
  }
  .stat-value small {
    font-size: 11px;
    color: #959e89;
    margin-left: 7px;
    font-weight: 400;
    letter-spacing: 0;
  }
  .stat-extra {
    color: #a1a794;
    font-size: 8px;
    margin-top: 9px;
    display: flex;
    gap: 5px;
    align-items: center;
  }
  .stat-extra-dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: #99ae81;
  }
  .stat-progress {
    width: 40px;
    height: 3px;
    border-radius: 4px;
    background: #f2e7d9;
    overflow: hidden;
  }
  .stat-progress span {
    display: block;
    height: 100%;
    background: #e88b51;
  }
  @media (max-width: 600px) {
    padding: 13px 12px;
    .stat-top {
      font-size: 9px;
    }
    .stat-value {
      font-size: 26px;
    }
  }
`;
