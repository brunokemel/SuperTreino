import { styled } from "styled-components";

export const SidebarContainer = styled.aside`
  position: fixed;
  inset: 0 auto 0 0;
  width: 236px;
  background: ${({ theme }) => theme.colors.sidebar};
  color: #a4ada3;
  z-index: 20;
  display: flex;
  flex-direction: column;
  padding: 32px 19px 0;
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 9px;
    color: white;
  }
  .brand-icon {
    color: #ff7139;
    display: flex;
    transform: rotate(-25deg);
  }
  .brand > span:last-child {
    font-family: "Barlow Condensed", sans-serif;
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.4px;
    line-height: 1;
  }
  .brand-light {
    color: #f57a44;
    font-weight: 600;
  }
  .brand small {
    display: block;
    color: #788174;
    font-family: "DM Sans", sans-serif;
    font-size: 7px;
    letter-spacing: 2.2px;
    margin-top: 9px;
    font-weight: 500;
  }
  .workspace {
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid #30382e;
    padding: 12px 10px;
    margin: 37px 4px 28px;
    border-radius: 6px;
    color: #e0e6db;
    font-size: 11px;
    font-weight: 600;
  }
  .workspace-icon {
    background: #2a3329;
    width: 31px;
    height: 31px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #b5c5a3;
    border-radius: 5px;
  }
  .workspace small {
    display: block;
    color: #788372;
    font-size: 9px;
    margin-top: 5px;
    font-weight: 400;
  }
  .workspace > svg {
    margin-left: auto;
    color: #7d8877;
  }
  .nav-label {
    font-size: 8px;
    font-weight: 600;
    letter-spacing: 1.7px;
    color: #727d6c;
    padding: 0 15px;
    margin-bottom: 12px;
  }
  nav {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .nav-item {
    border: 0;
    width: 100%;
    background: none;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: 5px;
    padding: 13px 14px;
    font-size: 11px;
    text-align: left;
    color: #9ba594;
    font-weight: 500;
    position: relative;
  }
  .nav-item:hover {
    color: white;
    background: #ffffff06;
  }
  .nav-item.active {
    color: #ff8450;
    background: #f87b3c15;
  }
  .nav-item.active::before {
    content: "";
    position: absolute;
    left: -19px;
    top: 10px;
    bottom: 10px;
    width: 3px;
    background: #f67e44;
    border-radius: 0 3px 3px 0;
  }
  .nav-count {
    margin-left: auto;
    background: #313b2c;
    border: 1px solid #414c38;
    font-size: 9px;
    padding: 1px 5px;
    border-radius: 4px;
  }
  .community-label {
    margin-top: 35px;
    margin-bottom: 7px;
  }
  .soon {
    font-size: 6px;
    color: #748367;
    border: 1px solid #35402c;
    border-radius: 3px;
    padding: 3px 4px;
    margin-left: auto;
    white-space: nowrap;
  }
  .sidebar-bottom {
    margin-top: auto;
    padding-top: 35px;
  }
  .motivation {
    border: 1px solid #323c2c;
    border-radius: 6px;
    margin: 0 4px 20px;
    padding: 16px 12px 18px;
    background: linear-gradient(135deg, #252d2030, #151a14);
  }
  .motivation > span {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 7px;
    letter-spacing: 1.2px;
    font-weight: 600;
    color: #caad84;
  }
  .motivation svg {
    color: #df8450;
  }
  .motivation p {
    font-size: 11px;
    line-height: 1.9;
    color: #a9b39e;
    margin-top: 10px;
  }
  .mini-line {
    width: 24px;
    height: 2px;
    background: #ba703b;
    margin-top: 13px;
  }
  .sidebar-bottom > .nav-item {
    font-size: 10px;
    margin-bottom: 14px;
  }
  .sidebar-bottom > .nav-item svg:last-child {
    margin-left: auto;
  }
  .profile {
    border: 0;
    border-top: 1px solid #2c3428;
    background: none;
    width: calc(100% + 38px);
    margin-left: -19px;
    padding: 19px 24px;
    display: flex;
    align-items: center;
    gap: 10px;
    color: #dce4d6;
    text-align: left;
    font-size: 11px;
  }
  .profile small {
    display: block;
    font-size: 8px;
    margin-top: 5px;
    color: #7d8975;
  }
  .profile > svg:last-child {
    margin-left: auto;
    color: #7b8871;
  }
  @media (min-width: 1600px) {
    width: 252px;
  }
  @media (max-width: 1000px) {
    width: 205px;
    padding-left: 13px;
    padding-right: 13px;
    .brand {
      padding: 0;
      gap: 8px;
    }
    .brand > span:last-child {
      font-size: 23px;
    }
    .nav-item {
      padding-left: 10px;
      gap: 10px;
    }
    .profile {
      width: calc(100% + 26px);
      margin-left: -13px;
    }
    .nav-item.active::before {
      left: -13px;
    }
    .soon {
      font-size: 5px;
    }
  }
  @media (max-width: 800px) {
    transform: translateX(-100%);
    transition: transform 0.25s;
    width: 236px;
    padding: 28px 19px 0;
    &.open {
      transform: translateX(0);
    }
    .profile {
      width: calc(100% + 38px);
      margin-left: -19px;
    }
  }
  @media (max-height: 780px) {
    .motivation {
      display: none;
    }
    .workspace {
      margin-top: 25px;
      margin-bottom: 22px;
    }
  }
`;
