import styled, { css } from "styled-components";
import { media } from "./MediaQueries";

export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  position: relative;

  /* Enhance scrolling behavior */
  scrollbar-width: thin;
  scrollbar-color: var(--color-grey-400) var(--color-grey-100);

  &::-webkit-scrollbar {
    height: 8px;
  }
  &::-webkit-scrollbar-track {
    background: var(--color-grey-100);
  }
  &::-webkit-scrollbar-thumb {
    background: var(--color-grey-400);
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-grey-500);
  }
`;

export const Table = styled.table`
  border-collapse: collapse;
  width: 100%;
  border-spacing: 0;
  /* Ensure sticky columns work properly */
  position: relative;

  ${(props) =>
    props.type === "tbl-cost-tracker" &&
    css`
      table-layout: fixed; /* Ensure columns respect assigned widths */
      min-width: 120rem;
    `}

  ${(props) =>
    props.type === "tbl-cost-tracker-for-survey-form" &&
    css`
      table-layout: initial;
      min-width: initial;
      overflow: hidden;
    `}

  ${(props) =>
    props.type === "tbl-license-report" &&
    css`
      border-collapse: collapse;
    `}

    ${(props) =>
    props.type === "tbl-report" &&
    css`
      border-collapse: collapse;
    `}
`;

export const Th = styled.th`
  padding: 0.8rem;

  background-color: ${(props) =>
    props.type === "contractor"
      ? "var(--color-red-700)"
      : "var(--color-blue-400)"};
  border-bottom: 2px solid var(--color-grey-300);
  border-right: 1px solid var(--color-grey-300);
  color: var(--color-grey-0);
  text-align: left;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;

  ${(props) =>
    props.type === "th-cost-tracker" &&
    css`
      white-space: nowrap;
      position: relative; /* Ensure resizer is positioned relative to Th */
    `}

  ${(props) =>
    props.type === "th-license-report" &&
    css`
      white-space: normal;

      &:nth-child(1) {
        width: 20%;
      } /* License Number */
      &:nth-child(2) {
        width: 15%;
      } /* Job Pack ID */
      &:nth-child(3) {
        width: 15%;
      } /* License Status */
      &:nth-child(4) {
        width: 20%;
      } /* Expiration Date */
      &:nth-child(5) {
        width: 30%;
      } /* Notes */
    `}

  ${(props) =>
    props.type === "th-civil-schedule" &&
    css`
      white-space: normal;
    `}

  &:first-child {
    border-top-left-radius: 5px;
  }
  &:last-child {
    border-right: none;
    border-top-right-radius: 5px;
  }
`;

export const Td = styled.td`
  padding: 0.5rem 0.8rem;
  border-bottom: 1px solid var(--color-grey-300);
  border-right: 1px solid var(--color-grey-300);
  font-size: 1.1rem;
  font-weight: 500;
  transition: none;

  ${(props) =>
    props.type === "td-cost-tracker" &&
    css`
      white-space: normal;
    `}
  ${(props) =>
    props.type === "td-license-report" &&
    css`
      white-space: normal;
    `}

  &:last-child {
    border-right: none;
  }
`;

export const Tr = styled.tr`
  transition: none;

  &:last-child ${Td} {
    border-bottom: none;
  }
`;

export const TableContainerBody = styled.tbody`
  border: 1px solid var(--color-grey-300);
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
`;

export const Button = styled.button`
  background-color: var(--color-blue-910);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 1.2rem;
  transition: all 0.3s;
  text-transform: uppercase;
  cursor: pointer;

  &:disabled {
    background-color: var(--color-grey-300) !important;
    color: var(--color-grey-0);
  }
  &:hover {
    background-color: var(--color-blue-500);
  }
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
  }

  span {
    text-transform: uppercase;
  }
`;

export const ControlContainer = styled.div`
  display: flex;
  gap: 1rem;
`;

export const ReportsContainer = styled.div`
  /* max-width: 150rem; */
  max-width: 100%;
  display: flex;
  flex-direction: column;
  /* gap: 1.6rem; */

  ${(props) =>
    props.type === "civil_schedule_container" &&
    css`
      gap: 1.6rem;
    `}
`;

export const TabsContainer = styled.div`
  /* margin: 1rem 0; */
`;

export const TabButton = styled.button`
  padding: 0.8rem 1.5rem;
  margin-right: 0.5rem;
  border: none;
  background-color: ${(props) =>
    props.$active ? "var(--color-blue-500)" : "var(--color-grey-300)"};
  color: ${(props) => (props.$active ? "white" : "black")};
  border-radius: 5px 5px 0 0;
  font-size: 1.1rem;
  font-weight: 500;
  text-transform: uppercase;
  cursor: pointer;
  &:hover {
    background-color: ${(props) =>
      props.$active ? "var(--color-blue-700)" : "var(--color-grey-200)"};
  }
  &:focus {
    border: none;
    outline: none;
  }
`;

export const TabContent = styled.div`
  padding: 1rem;
  border-radius: 0 4px 4px 4px;
  font-size: 1.1rem;

  ${(props) =>
    props.type === "tab-content-cost-tracker" &&
    css`
      border: none;
    `}
  ${(props) =>
    props.type === "tab-content-report" &&
    css`
      border: 1px solid #ddd;
      flex-direction: column;
      gap: 1.6rem;
      min-height: 50vh;
      display: flex;
    `}
`;

// Styled skeleton components

export const SkeletonButton = styled.div`
  width: ${({ width }) => width};
  height: ${({ height }) => height};
  background: #e0e0e0;
  border-radius: 4px;
  margin-right: 10px;
  animation: pulse 1.5s infinite ease-in-out;

  @keyframes pulse {
    0% {
      background-color: #e0e0e0;
    }
    50% {
      background-color: #f0f0f0;
    }
    100% {
      background-color: #e0e0e0;
    }
  }
`;

export const SkeletonRect = styled.div`
  width: ${({ width }) => width};
  height: ${({ height }) => height};
  background: #e0e0e0;
  border-radius: 4px;
  animation: pulse 1.5s infinite ease-in-out;

  @keyframes pulse {
    0% {
      background-color: #e0e0e0;
    }
    50% {
      background-color: #f0f0f0;
    }
    100% {
      background-color: #e0e0e0;
    }
  }
`;

export const SkeletonPagination = styled.div`
  margin: 20px 0;
  display: flex;
  justify-content: center;
`;

export const RowContainerTable = styled.div`
  display: grid;
  gap: 1.6rem;
  width: 100%;
  grid-template-columns: repeat(3, 1fr);

  @media screen and (max-width: ${media.lg}) {
    grid-template-columns: repeat(1, 1fr);
  }
  @media screen and (max-width: ${media.md}) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export const RowContainerDashboard = styled.div`
  display: grid;
  gap: 1.6rem;
  width: 100%;
  grid-template-columns: repeat(2, 1fr);

  @media screen and (max-width: ${media.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media screen and (max-width: ${media.md}) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

// Styled container for the Gantt chart
export const ReportContainer = styled.div`
  width: 100%;
  padding: 10px;
  background-color: var(--color-grey-0);
  border-radius: 5px;
  box-shadow: 1px 2px 10px rgba(0, 0, 0, 0.1);
  border: solid 1px var(--color-grey-300);
  ${(props) =>
    props.type === "container-table" &&
    css`
      height: 250px;
      overflow-y: auto;
    `}
  ${(props) =>
    props.type === "container-gantt" &&
    css`
      height: 600px;
      border: solid 1px var(--color-grey-300);
    `}

  ${(props) =>
    props.type === "container-dashboard" &&
    css`
      height: 400px;
      overflow-y: auto;
    `}
`;

ReportContainer.defaultProps = {
  type: "container-table",
};

// Styled loading and error messages
export const Message = styled.div`
  text-align: center;
  padding: 20px;
  font-size: 1.2rem;
  color: ${(props) => (props.error ? "#d32f2f" : "#1976d2")};
`;

export const TotalRow = styled(Tr)`
  background-color: var(--color-grey-100);
  font-weight: 800;
  color: var(--color-grey-900);
  border-top: 2px solid var(--color-grey-300);

  ${Td} {
    padding: 1.2rem 0.8rem;
    font-size: 1.2rem;
    font-weight: 800;
    text-transform: uppercase;
  }
`;

// DashboardBox for the report

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.6rem;

  @media (max-width: ${media.xl}) {
    grid-template-columns: repeat(4, 1fr); /* 3 columns for medium screens */
  }

  @media (max-width: ${media.lg}) {
    grid-template-columns: repeat(2, 1fr); /* 2 columns for small screens */
  }
  @media (max-width: ${media.md}) {
    grid-template-columns: 1fr; /* 1 column for extra small screens */
  }
`;

export const StyledSummary = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 1rem;
  display: grid;
  grid-template-columns: 6.4rem 1fr;
  grid-template-rows: auto auto;
  column-gap: 1.6rem;
  row-gap: 0.4rem;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
`;

export const Icon = styled.div`
  grid-row: 1 / -1;
  aspect-ratio: 1;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-${(props) => props.color}-100);

  & svg {
    width: 3.2rem;
    height: 3.2rem;
    color: var(--color-${(props) => props.color}-700);
  }
`;

export const Title = styled.h5`
  align-self: end;
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-500);
`;

export const Value = styled.p`
  font-size: 3rem;
  line-height: 1;
  font-weight: 500;
  color: ${(props) =>
    props.$clickable ? "var(--color-blue-900)" : "var(--color-grey-900)"};
  text-decoration: ${(props) => (props.$clickable ? "underline" : "none")};
  cursor: ${(props) => (props.$clickable ? "pointer" : "default")};

  ${(props) =>
    props.type === "sld-counter" &&
    css`
      font-size: 2.2rem;
      color: var(--color-orange-900);
      font-weight: 600;
    `}

  &:hover {
    color: ${(props) =>
      props.$clickable ? "var(--color-blue-900)" : "var(--color-grey-900)"};
  }
`;

// Styling Column Pinning
export const StickyTh = styled.th.withConfig({
  shouldForwardProp: (prop) => prop !== "column", // Prevent 'bgColor' from being passed to the DOM element
})`
  position: sticky;
  left: ${(props) => props.column?.columnDef?.meta?.leftOffset || -0.5}px;
  z-index: 3;
  background-color: var(--color-yellow-100);
  border-right: 1px solid var(--color-grey-300) !important;
  box-shadow: -4px 0 4px -4px gray inset;
`;

export const StickyTd = styled.td.withConfig({
  shouldForwardProp: (prop) => prop !== "column", // Prevent 'bgColor' from being passed to the DOM element
})`
  position: sticky;
  left: ${(props) => props.column?.columnDef?.meta?.leftOffset || -0.5}px;
  z-index: 2;
  background-color: var(--color-yellow-100);
  border-right: 1px solid var(--color-grey-300) !important;
  box-shadow: -4px 0 4px -4px gray inset;
  opacity: 0.95;
`;

export const Resizer = styled.div`
  position: absolute;
  right: -10px;
  z-index: 2;
  top: -7px;
  height: 32px;
  width: 3px;
  background: rgb(249 1 1 / 20%);
  cursor: col-resize;
  user-select: none;
  touch-action: none;

  &.isResizing {
    background: blue;
    opacity: 1;
  }

  &:hover {
    background: blue;
    opacity: 1;
  }
`;
