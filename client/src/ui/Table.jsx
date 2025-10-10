import { createContext, useContext } from "react";
import styled, { css } from "styled-components";
import {
  GRID_TEMPLATE_COLUMNS,
  GRID_TEMPLATE_COLUMNS_BLOCKAGE,
  GRID_TEMPLATE_COLUMNS_CHAMBER,
  GRID_TEMPLATE_COLUMNS_CHILD,
  GRID_TEMPLATE_COLUMNS_BUILD,
} from "../utils/constants";

const StyledTable = styled.div`
  ${(props) =>
    props.type === "card-normal" &&
    css`
      font-size: 1.4rem;
      background-color: var(--color-blue-100);
      border-radius: 7px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 8px;
    `}

  ${(props) =>
    props.type === "card-child" &&
    `
    border: 1px solid var(--color-grey-200);
    font-size: 1.4rem;
    border-radius: 7px;
    overflow: hidden;
  `}

  ${(props) =>
    props.type === "child" &&
    `
    border: none;
    font-size: 1.2rem;
  `}
`;
StyledTable.defaultProps = {
  type: "card-normal",
};

const CommonRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.columns};
  column-gap: 2.4rem;
  align-items: center;
  transition: none;
`;

const GRID_TEMPLATES = {
  "child-fibre_ducts": GRID_TEMPLATE_COLUMNS,
  "child-chambers": GRID_TEMPLATE_COLUMNS_CHAMBER,
  "child-blockages": GRID_TEMPLATE_COLUMNS_BLOCKAGE,
  "child-build-change": GRID_TEMPLATE_COLUMNS_BUILD,
  default: GRID_TEMPLATE_COLUMNS,
};

export const StyledHeader = styled(CommonRow)`
  display: grid;
  grid-template-columns: ${(props) =>
    GRID_TEMPLATES[props.type] || GRID_TEMPLATES.default};
  padding: 0.3rem 1rem;
  gap: 0.5rem;

  align-items: center;
  background-color: var(--color-blue-400);

  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--color-grey-0);

  border-top-left-radius: 5px;
  border-top-right-radius: 5px;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-300);
  }

  ${(props) =>
    props.type === "child" &&
    css`
      grid-template-columns: ${GRID_TEMPLATE_COLUMNS_CHILD};
      background-color: var(--color-grey-200);
      font-size: 1rem;
      text-transform: none;
      color: var(--color-grey-700);
    `}
`;

const StyledRow = styled(CommonRow)`
  display: grid;
  grid-template-columns: ${(props) =>
    GRID_TEMPLATES[props.type] || GRID_TEMPLATES.default};
  padding: 0.3rem 1rem;
  gap: 0.5rem;
  align-items: center;
  background-color: var(--color-grey-0);

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-300);
  }

  ${(props) =>
    props.type === "child" &&
    css`
      grid-template-columns: ${GRID_TEMPLATE_COLUMNS_CHILD};
    `}
`;

export const Col = styled.div`
  ${(props) =>
    props.type === "tbl-child-header-center" &&
    css`
      text-align: center;
    `}
  ${(props) =>
    props.type === "col-comments" &&
    css`
      border-right: solid 1px var(--color-grey-300);
      display: grid;
      height: 100%;
      align-items: center;

      p {
        padding-right: 5px;
      }
    `}

  ${(props) =>
    props.type === "tbl-child-header-end" &&
    css`
      text-align: end;
    `}    
  
  ${(props) =>
    props.type === "tbl-child-row" &&
    css`
      font-size: 1rem;
      font-weight: 500;
      color: var(--color-grey-700);
      height: -webkit-fill-available;
    `}
  ${(props) =>
    props.type === "col-label" &&
    css`
      grid-template-columns: 1fr !important;
      border-right: solid 1px var(--color-grey-700);
      display: grid;
      height: 100%;
      align-items: center;

      p {
        padding-right: 5px;
      }
    `}
  ${(props) =>
    props.type === "col-value" &&
    css`
      grid-template-columns: 1fr !important;
      font-size: 1rem;
      font-weight: 500;
      height: -webkit-fill-available;
    `}

  ${(props) =>
    props.type === "sld-label-box" &&
    css`
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    `}

  ${(props) =>
    props.type === "sld-legend" &&
    css`
      display: grid;
      gap: 0.2rem;
    `}

  overflow: ${(props) => (props.$truncate ? "hidden" : "visible")};
  white-space: ${(props) => (props.$truncate ? "nowrap" : "normal")};
  text-overflow: ${(props) => (props.$truncate ? "ellipsis" : "clip")};

  span {
    font-size: 1.1rem;
  }
`;

Col.defaultProps = {
  $colType: "normal",
  $truncate: false,
};

const StyledBody = styled.section`
  margin: 0;
  border: 1px solid var(--color-grey-300);
  border-top: none;

  ${(props) =>
    props.type === "body-sub-child" &&
    `
      display: grid;
      gap: 5px;
    `}
`;

const Footer = styled.footer`
  background-color: var(--color-blue-100);
  display: flex;
  justify-content: center;
  padding: 0.5rem;
  height: 40px;

  /* This will hide the footer when it contains no child elements. Possible thanks to the parent selector :has 🎉 */
  &:not(:has(*)) {
    display: none;
  }
`;

const TableContext = createContext();

function Table({ columns, children, type }) {
  return (
    <TableContext.Provider value={{ columns, type }}>
      <StyledTable role="table" type={type}>
        {children}
      </StyledTable>
    </TableContext.Provider>
  );
}

function Header({ children }) {
  const { columns, type } = useContext(TableContext);
  return (
    <StyledHeader role="row" columns={columns} as="header" type={type}>
      {children}
    </StyledHeader>
  );
}
function Row({ children }) {
  const { columns, type } = useContext(TableContext);
  return (
    <StyledRow role="row" columns={columns} type={type}>
      {children}
    </StyledRow>
  );
}
function Body({ data, render }) {
  return <StyledBody>{render}</StyledBody>;
}
function BodyRender({ children, type }) {
  return <StyledBody type={type}>{children}</StyledBody>;
}

Table.Header = Header;
Table.Body = Body;
Table.BodyRender = BodyRender;
Table.Row = Row;
Table.Footer = Footer;

export default Table;
