import { styled } from "styled-components";
export const WeekScheduleContainer = styled.div`
  .weekly-section {
    min-width: 0;
  }
  .week-days {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 9px;
  }
  .day-card {
    min-width: 0;
    text-align: left;
    display: flex;
    flex-direction: column;
    height: 139px;
    border: 1px solid #e3e8dc;
    background: white;
    border-radius: 7px;
    padding: 12px 11px;
  }
  .day-card:hover {
    border-color: #e7b496;
    transform: translateY(-2px);
  }
  .day-card.selected {
    border-color: #ec8857;
    background: #fff6ed;
    box-shadow: 0 0 0 1px #f1bb9530;
  }
  .day-card > div {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    font-size: 8px;
    color: #a0a793;
    font-weight: 600;
    letter-spacing: 0.7px;
  }
  .day-card.selected > div {
    color: #d47a4b;
  }
  .day-letter,
  .day-marker {
    font-size: 7px;
    width: 16px;
    height: 16px;
    border-radius: 4px;
    background: #f1f3eb;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .day-marker {
    background: #f8dfc9;
    color: #b96f43;
  }
  .day-card > svg {
    margin-top: 12px;
    color: #9da78f;
    width: 18px;
  }
  .day-card.selected > svg {
    color: #dd8250;
  }
  .day-card > strong {
    font-size: 10px;
    font-weight: 650;
    margin-top: 7px;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    color: #505944;
  }
  .day-card.selected > strong {
    color: #895b36;
  }
  .day-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    font-size: 8px;
    color: #a4aa97;
    margin-top: auto;
    padding-top: 5px;
  }
  .selected-dot {
    height: 4px;
    width: 4px;
    border-radius: 50%;
    background: #ee8a4e;
  }
  .workout-panel {
    margin-top: 16px;
    border: 1px solid #e2e7d9;
    background: white;
    border-radius: 7px;
  }
  .workout-panel-heading {
    display: flex;
    justify-content: space-between;
    padding: 20px 20px 17px;
  }
  .workout-day {
    font-size: 7px;
    color: #a1a88f;
    letter-spacing: 1px;
    font-weight: 600;
  }
  .workout-day > span {
    color: #db9367;
    margin: 0 4px;
  }
  .workout-panel h3 {
    font-size: 20px;
    letter-spacing: -0.6px;
    font-weight: 650;
    margin-top: 6px;
  }
  .workout-meta {
    display: flex;
    gap: 16px;
    margin-top: 10px;
    color: #9aa38b;
    font-size: 8px;
  }
  .workout-meta > span {
    display: flex;
    gap: 5px;
    align-items: center;
  }
  .level-bars {
    color: #a5b28e;
    letter-spacing: 1px;
  }
  .workout-panel-heading > button {
    align-self: flex-start;
  }
  .exercise-preview {
    padding: 0 20px;
  }
  .exercise-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-top: 1px solid #eff1ea;
  }
  .exercise-index {
    color: #b3bba9;
    font-size: 8px;
    font-weight: 550;
  }
  .exercise-row img {
    height: 36px;
    width: 42px;
    border-radius: 4px;
    filter: saturate(0.55);
  }
  .exercise-row > div {
    min-width: 0;
  }
  .exercise-row strong {
    display: block;
    color: #5a634e;
    font-size: 10px;
    font-weight: 600;
    line-height: 1.4;
  }
  .exercise-row > div > span {
    display: block;
    margin-top: 4px;
    font-size: 8px;
    color: #aab09c;
  }
  .exercise-row i {
    font-style: normal;
    margin: 0 4px;
  }
  .set-info {
    font-size: 10px;
    color: #7a8668;
    margin-left: auto;
    white-space: nowrap;
  }
  .set-info span {
    color: #c2c8b5;
    margin: 0 5px;
  }
  .workout-panel-bottom {
    border-top: 1px solid #edf0e6;
    margin-top: 3px;
    padding: 13px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .workout-panel-bottom .text-button {
    font-size: 9px;
  }
  .workout-panel-bottom .button {
    font-size: 9px;
    min-height: 31px;
    padding: 7px 11px;
  }
  @media (min-width: 1450px) {
    .day-card {
      height: 149px;
    }
    .day-card > strong {
      font-size: 12px;
    }
    .exercise-row strong {
      font-size: 12px;
    }
  }
  @media (max-width: 1150px) {
    .day-card {
      padding: 10px 8px;
    }
  }
  @media (max-width: 600px) {
    .week-days {
      gap: 6px;
      overflow-x: auto;
      grid-template-columns: repeat(5, minmax(85px, 1fr));
      padding-bottom: 5px;
    }
    .day-card {
      height: 133px;
    }
    .workout-panel-heading {
      padding: 18px 15px 15px;
    }
    .exercise-preview {
      padding: 0 15px;
    }
    .exercise-row {
      gap: 8px;
    }
    .exercise-row img {
      width: 33px;
      height: 33px;
    }
    .exercise-row strong {
      font-size: 9px;
    }
    .set-info {
      font-size: 9px;
    }
    .workout-meta {
      gap: 10px;
    }
    .workout-panel-bottom {
      padding: 12px 15px;
    }
  }
`;
