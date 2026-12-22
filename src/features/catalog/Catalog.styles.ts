import { styled } from "styled-components";

export const CatalogContainer = styled.div`
  margin-top: 32px;
  .catalog-controls {
    flex-wrap: wrap;
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
  }
  .search-box {
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid #e4e8dc;
    border-radius: 5px;
    background: white;
    padding: 10px 12px;
    min-width: min(290px, 100%);
    flex: 1;
    color: #a3ad94;
  }
  .search-box:focus-within {
    border-color: #dc9b74;
  }
  .search-box svg {
    flex-shrink: 0;
    width: 15px;
  }
  .search-box input {
    border: none;
    outline: none;
    font-size: 12px;
    width: 100%;
    background: transparent;
    color: #525e45;
  }
  .search-box input::placeholder {
    color: #666;
  }
  .filter-tabs {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
  }
  .filter-tabs button {
    font-size: 12px;
    padding: 8px 10px;
    background: transparent;
    border: 1px solid transparent;
    color: #535353;
    border-radius: 4px;
    white-space: nowrap;
  }
  .filter-tabs button:hover {
    color: #c67545;
  }
  .filter-tabs button.selected {
    background: #f7eadd;
    color: #bb7449;
    border-color: #f0ddc9;
  }
  .catalog-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }
  .catalog-card {
    border-radius: 7px;
    overflow: hidden;
    border: 1px solid #e4e8db;
    background: white;
    transition:
      box-shadow 0.2s,
      transform 0.2s;
  }
  .catalog-card:hover {
    box-shadow: 0 7px 20px #29371e0b;
    transform: translateY(-3px);
  }
  .catalog-image {
    position: relative;
    height: 205px;
    overflow: hidden;
    background: #293023;
  }
  .catalog-image img.loading {
    background: linear-gradient(105deg, #eceee9 30%, #fafbf9 48%, #eceee9 66%)
      100% 0 / 300% 100%;
    color: transparent;
    @media (prefers-reduced-motion: no-preference) {
      animation: catalogShine 1.6s linear infinite;
    }
  }
  @keyframes catalogShine {
    to {
      background-position: 0 0;
    }
  }
  .catalog-image small {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: #555;
    background: #f1f2ef;
  }
  .catalog-image::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, #111d1370, transparent 60%);
    pointer-events: none;
  }
  .catalog-image img {
    width: 100%;
    height: 100%;
    filter: saturate(0.5);
    transition: transform 0.4s;
  }
  .catalog-card:hover img {
    transform: scale(1.045);
  }
  .catalog-image > span {
    position: absolute;
    left: 12px;
    top: 12px;
    z-index: 1;
    font-size: 11px;
    color: #f4f3df;
    background: #26352299;
    border: 1px solid #c2cba52e;
    padding: 4px 8px;
    border-radius: 3px;
    backdrop-filter: blur(10px);
  }
  .catalog-image > .add {
    position: absolute;
    right: 11px;
    top: 11px;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    color: white;
    background: #17201355;
    border: 1px solid #fff4;
    backdrop-filter: blur(8px);
  }
  .catalog-image > .add:hover {
    background: #f46b35;
    border-color: #f46b35;
  }
  .catalog-card-body {
    padding: 14px 14px 13px;
  }
  .catalog-card-body > span {
    font-size: 10px;
    letter-spacing: 1.1px;
    color: #a5ad96;
  }
  .catalog-card-body h3 {
    font-size: 15px;
    letter-spacing: -0.2px;
    font-weight: 600;
    margin-top: 6px;
    min-height: 30px;
    line-height: 1.4;
  }
  .catalog-card-body > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    margin-top: 10px;
    color: #adb59d;
    font-size: 11px;
  }
  .catalog-card-body i {
    font-style: normal;
    margin: 0 4px;
  }
  .catalog-card-body svg {
    color: #aa9272;
    width: 13px;
  }
  .catalog-hint {
    color: #929c83;
    font-size: 11px;
    margin-top: 20px;
    line-height: 1.8;
  }
  @media (min-width: 1450px) {
    .catalog-image {
      height: 173px;
    }
    .catalog-card-body h3 {
      font-size: 13px;
    }
  }
  @media (max-width: 1100px) {
    .catalog-controls {
      flex-wrap: wrap;
      flex-wrap: wrap;
      gap: 11px;
    }
    .search-box {
      min-width: 220px;
    }
    .catalog-grid {
      gap: 11px;
    }
    .catalog-image {
      height: 125px;
    }
    .catalog-card-body {
      padding: 12px 10px;
    }
  }
  @media (max-width: 600px) {
    margin-top: 28px;
    .catalog-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
    .catalog-image {
      height: 140px;
    }
    .search-box {
      max-width: none;
      flex-basis: 100%;
    }
    .filter-tabs {
      gap: 2px;
    }
    .filter-tabs button {
      padding: 7px 9px;
    }
  }
`;
