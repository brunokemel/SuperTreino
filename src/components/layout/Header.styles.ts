import { styled } from "styled-components";
export const HeaderContainer = styled.header`
  height: 76px;
  border-bottom: 1px solid #e9ece4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 38px;
  background: #ffffff85;
  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 11px;
    font-size: 10px;
    color: #a0a597;
  }
  .breadcrumb strong {
    font-weight: 550;
    color: #565e4e;
  }
  .top-actions {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .today-date {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 10px;
    color: #8e9685;
  }
  .today-date svg {
    color: #8c967e;
  }
  .top-divider {
    height: 21px;
    width: 1px;
    background: #e4e8dd;
  }
  .notification-button {
    position: relative;
    background: transparent;
    border: 0;
    color: #727e67;
    padding: 3px;
    display: flex;
  }
  .notification-button i {
    width: 5px;
    height: 5px;
    border: 1px solid #fafbf8;
    background: #f6773d;
    border-radius: 50%;
    position: absolute;
    right: 5px;
    top: 2px;
  }
  .mobile-brand,
  .mobile-toggle {
    display: none;
    border: 0;
    padding: 0;
    background: none;
  }
  @media (max-width: 1200px) {
    padding: 0 25px;
  }
  @media (max-width: 800px) {
    height: 65px;
    .mobile-brand {
      display: block;
    }
    .breadcrumb > span,
    .breadcrumb > svg {
      display: none;
    }
    .mobile-toggle {
      display: flex;
      margin-right: 4px;
    }
  }
  @media (max-width: 390px) {
    .breadcrumb strong {
      display: none;
    }
  }
  @media (max-width: 600px) {
    padding: 0 18px;
    .today-date,
    .top-divider {
      display: none;
    }
    .top-actions {
      gap: 15px;
    }
    .breadcrumb {
      gap: 7px;
    }
  }
`;
