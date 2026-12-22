import { styled } from "styled-components";

export const ModalContainer = styled.div`
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #101a13aa;
    padding: 25px;
    backdrop-filter: blur(6px);
  }
  .modal {
    width: 460px;
    max-width: 100%;
    background: #fcfdf9;
    border: 1px solid #ffffff30;
    border-radius: 14px;
    padding: 38px;
    position: relative;
    max-height: calc(100dvh - 50px);
    overflow-y: auto;
    box-shadow: 0 25px 100px #0003;
  }
  .modal.wide-modal {
    width: 640px;
  }
  .modal-close {
    position: absolute;
    top: 15px;
    right: 15px;
  }
  .modal h2 {
    font-size: 28px;
    letter-spacing: -1px;
    font-weight: 650;
    margin-top: 12px;
    margin-bottom: 9px;
  }
  .copy-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 16px 0;
  }
  .copy-actions button {
    flex: 1 1 auto;
  }
  .modal .copy-preview {
    background: #fff3e9;
    border-radius: 12px;
    padding: 16px;
    gap: 10px;
    font-size: 13px;
    overflow-wrap: anywhere;
  }
  .copy-preview ul {
    list-style: none;
    padding: 0;
    line-height: 1.8;
  }
  .modal .copy-preview p {
    color: #564b41;
  }
  .modal details {
    margin-top: 14px;
    padding: 14px;
    background: white;
    border: 1px solid #dde4d3;
    border-radius: 10px;
    overflow-wrap: anywhere;
  }
  .modal summary {
    cursor: pointer;
    font-weight: 650;
    font-size: 14px;
  }
  .modal .edit-list p {
    color: #484e43;
    overflow-wrap: anywhere;
  }
  .modal p[role="alert"] {
    color: #ab3b18;
  }
  .modal h3 {
    font-size: 17px;
    margin: 16px 0;
  }
  .modal p {
    font-size: 12px;
    color: #929d82;
    line-height: 1.8;
  }
  .modal-brand {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 57px;
    width: 57px;
    border-radius: 13px;
    background: #fff0df;
    color: #df8752;
    margin-bottom: 23px;
    transform: rotate(-8deg);
  }
  .modal .eyebrow {
    font-size: 8px;
    letter-spacing: 1.5px;
  }
  form {
    margin-top: 25px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 11px;
    color: #748362;
    font-weight: 500;
  }
  input,
  select {
    border: 1px solid #dde4d3;
    border-radius: 5px;
    background: white;
    color: #4d5a40;
    padding: 12px;
    width: 100%;
    font-size: 12px;
    min-height: 41px;
  }
  input:focus,
  select:focus {
    outline: none;
    border-color: #e7a073;
    box-shadow: 0 0 0 3px #ffbd8b19;
  }
  input::placeholder {
    color: #b1baa4;
  }
  form .button {
    width: 100%;
    margin-top: 3px;
  }
  .form-columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
  }
  .modal .form-note {
    font-size: 10px;
    margin-top: 18px;
    color: #a2ac94;
  }
  .modal > .text-button {
    margin-top: 17px;
  }
  .delete-exercise {
    margin-top: 14px;
    color: #b75c42;
  }
  .modal > .button {
    margin-top: 22px;
  }
  .modal-day-tabs {
    display: flex;
    gap: 8px;
    margin-top: 22px;
  }
  .modal-day-tabs button {
    flex: 1;
    padding: 11px 10px;
    border-radius: 5px;
    border: 1px solid #e4e9db;
    background: white;
    font-size: 10px;
    color: #99a489;
  }
  .modal-day-tabs button.selected {
    border-color: #efb18a;
    background: #fff1e3;
    color: #c07c4b;
  }
  .edit-list {
    display: flex;
    flex-direction: column;
  }
  .edit-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 0;
    border-bottom: 1px solid #e8eddf;
  }
  .edit-row > div {
    flex: 1;
  }
  .edit-row strong {
    font-size: 11px;
    font-weight: 600;
    display: block;
    line-height: 1.5;
  }
  .edit-row small {
    color: #a6b197;
    font-size: 9px;
    margin-top: 3px;
    display: block;
  }
  .edit-row label {
    max-width: 75px;
    gap: 5px;
    font-size: 8px;
  }
  .edit-row input {
    padding: 7px 8px;
    min-height: 31px;
    font-size: 10px;
  }
  .add-select {
    margin-top: 20px;
  }
  .workout-live {
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: space-between;
    padding-right: 15px;
  }
  .workout-live > span:last-child {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: #ae875f;
  }
  .workout-progress {
    height: 4px;
    background: #e9eede;
    border-radius: 4px;
    margin: 25px 0 12px;
    overflow: hidden;
  }
  .workout-progress > span {
    display: block;
    height: 100%;
    background: #ed8c50;
    transition: width 0.3s;
  }
  .live-row {
    display: flex;
    gap: 13px;
    align-items: center;
    width: 100%;
    text-align: left;
    padding: 18px 0;
    border: 0;
    border-bottom: 1px solid #e7eddd;
    background: transparent;
  }
  .live-row:hover {
    background: #f4f7ed;
  }
  .live-row strong {
    display: block;
    font-size: 13px;
    font-weight: 550;
  }
  .live-row small {
    display: block;
    font-size: 10px;
    margin-top: 5px;
    color: #a6b097;
  }
  .live-row > svg {
    margin-left: auto;
    color: #bcc5af;
  }
  .check-box {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #d5dfc7;
    border-radius: 6px;
    flex-shrink: 0;
  }
  .live-row.done .check-box {
    background: #e79a61;
    border-color: #e79a61;
    color: white;
  }
  .live-row.done strong {
    color: #99a389;
    text-decoration: line-through;
  }
  .feature-note {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 17px;
    background: #f0f3e9;
    border-radius: 7px;
    margin-top: 23px;
    color: #8b9b75;
    font-size: 12px;
    line-height: 1.7;
  }
  .feature-note svg {
    flex-shrink: 0;
    margin-top: 3px;
  }
  .help-item {
    display: flex;
    gap: 15px;
    align-items: flex-start;
    margin-top: 22px;
  }
  .help-item > svg {
    color: #cb915f;
    flex-shrink: 0;
    margin-top: 4px;
  }
  .help-item strong {
    display: block;
    color: #606f50;
    margin-bottom: 3px;
  }
  @media (max-width: 600px) {
    .modal-backdrop {
      padding: 15px;
    }
    .modal {
      padding: 32px 23px;
      max-height: calc(100dvh - 30px);
    }
    .modal h2 {
      font-size: 25px;
    }
    .edit-row {
      gap: 7px;
    }
    .edit-row strong {
      font-size: 10px;
    }
    .edit-row label {
      max-width: 55px;
    }
    .workout-live {
      padding-top: 12px;
      padding-right: 0;
    }
    .workout-live .eyebrow {
      font-size: 6px;
      letter-spacing: 0.7px;
    }
  }
`;
