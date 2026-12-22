import { styled } from "styled-components";
export const RemindersPreviewContainer = styled.div`
  .reminder-card {
    background: white;
    border: 1px solid #e4e8dc;
    border-radius: 7px;
    padding: 18px;
  }
  .reminder-card h2 {
    font-size: 13px;
    letter-spacing: -0.2px;
    gap: 7px;
  }
  .reminder-card h2 svg {
    color: #a4af92;
    width: 15px;
  }
  .reminder-card .section-heading {
    margin-bottom: 7px;
  }
  .mini-reminder {
    padding: 15px 0;
    border-bottom: 1px solid #edf0e7;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-between;
  }
  .reminder-time {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.5px;
    color: #4c5840;
  }
  .reminder-time small {
    display: block;
    font-size: 8px;
    color: #a3ad94;
    margin-top: 3px;
    letter-spacing: 0;
    font-weight: 400;
  }
  .mini-reminder p {
    width: 100%;
    font-size: 9px;
    color: #929d84;
    margin-top: 10px;
  }
  .reminder-card > .text-button {
    font-size: 9px;
    padding-top: 15px;
  }
  @media (max-width: 1000px) {
    .reminder-card .mini-reminder {
      padding: 10px 0;
    }
  }
  @media (max-width: 600px) {
    .reminder-card {
      padding: 14px;
    }
  }
`;
