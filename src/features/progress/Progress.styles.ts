import { styled } from "styled-components";
export const ProgressContainer = styled.div`
  .history-row {
    display: flex;
    align-items: center;
    gap: 17px;
    border-bottom: 1px solid #ecf0e4;
    padding: 20px 0;
  }
  .history-row > div {
    flex: 1;
  }
  .history-row strong {
    font-size: 13px;
    font-weight: 600;
  }
  .history-row p {
    font-size: 11px;
    margin-top: 5px;
    color: #9ba78c;
  }
  .status-pill {
    background: #eef4e7;
    color: #809a65;
    border-radius: 4px;
    padding: 5px 9px;
    font-size: 10px;
  }
`;
