import { styled } from "styled-components";
export const RemindersContainer = styled.div`
  .info-note {
    color: #8b957c;
    line-height: 1.8;
    margin-bottom: 15px;
    max-width: 620px;
  }
  .reminder-list-row {
    display: flex;
    align-items: center;
    gap: 17px;
    padding: 22px 0;
    border-bottom: 1px solid #ecf0e4;
  }
  .reminder-list-row > div {
    flex: 1;
  }
  .reminder-list-row strong {
    font-weight: 600;
    font-size: 13px;
  }
  .reminder-list-row p {
    font-size: 11px;
    color: #9aa58c;
    margin-top: 5px;
  }
  @media (max-width: 600px) {
    .reminder-list-row {
      gap: 10px;
    }
    .reminder-list-row strong {
      font-size: 11px;
    }
    .reminder-list-row > .stat-icon {
      display: none;
    }
  }
`;
