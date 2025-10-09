import styled, { css } from "styled-components";

export const BtnControl = styled.div`
  display: grid;
  /* grid-template-columns: repeat(2, 0.5fr); */
  grid-template-columns: 1fr;
  gap: 5px;
  width: 100%;
  align-items: center;
  /* height: -webkit-fill-available; */
  /* border-left: solid 1px var(--color-grey-300); */

  padding-left: 5px;

  ${(props) =>
    props.type === "network-btn-group" &&
    css`
      display: flex;
      align-items: center;
      justify-content: end;
      gap: 5px;
      width: 100%;
    `}

  div {
    // div for buttons
    display: flex;
    gap: 10px;
    grid-column: 2 / span 1;
    width: 100%;
    flex-direction: row-reverse;
    align-items: flex-start;
  }

  a {
    svg {
      font-size: 2rem;
      color: var(--color-nbi-color);
    }
  }
  button:focus {
    outline: none;
  }
  button:has(svg) {
    font-size: 2rem;
    color: var(--color-nbi-color);
    line-height: 0;
    border: none;
    background: none;
    outline: none;
  }
`;

export const ToggleButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  color: var(--color-grey-700);

  span {
    font-size: 1rem;
    font-weight: 500;
    color: var(--color-blue-400);
  }

  &:focus {
    outline: none;
  }
`;

export const ExpandableContent = styled.div`
  grid-column: span 8;
  background: var(--color-grey-100);
  padding: 1rem;
  display: ${(props) => (props.$isExpanded ? "block" : "none")};
  overflow-x: auto;
  white-space: nowrap;
`;

export const SubItemArrow = styled.div`
  pointer-events: none;
  top: 20px;
  left: -40px;
  width: 40px;
  position: absolute;
  z-index: 100;
  border: solid 1px var(--color-blue-400);
`;
