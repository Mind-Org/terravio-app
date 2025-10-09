import styled, { css } from "styled-components";

export const Container = styled.div`
  display: grid;
  height: 100vh;
  width: 100%;
  grid-template-columns: 300px 1fr;
  grid-template-rows: auto 1fr;
  gap: 1rem;
`;

export const TopLeftPanel = styled.div`
  font-family: "Roboto", sans-serif;
  max-width: 300px;
  border-bottom: solid 1px var(--color-grey-50);
`;

export const TopRightPanel = styled.div`
  font-family: "Roboto", sans-serif;
  border-bottom: solid 1px var(--color-grey-50);
`;

export const SidebarStyle = styled.div`
  /* background: var(--color-grey-0); */
  padding: 0;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 2px 0 5px var(--shadow-sm);
  font-family: "Roboto", sans-serif;
  max-width: 300px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  font-size: 1.2rem;
  grid-row: 2 / 3;
`;

export const MapWrapper = styled.div`
  /* border-left: solid 1rem var(--color-grey-300); */
`;

export const RouteDetails = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-700);

  ${(props) =>
    props.type === "route_instructions" &&
    css`
      border-top: solid 5px var(--color-red-700);
      display: flex;
      flex-direction: column;
      gap: 1rem;
      justify-content: space-between;
    `}

  ${(props) =>
    props.type === "route_total" &&
    css`
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    `}

  ${(props) =>
    props.type === "route_between" &&
    css`
      display: flex;
      align-items: center;
      flex-direction: column;
    `}

  ${(props) =>
    props.type === "route_forms" &&
    css`
      border-top: none;
    `}
`;

export const RouteDetailInfo = styled.div`
  background-color: var(--color-grey-100);
  color: var(--color-gey-0);
  font-size: 1.4rem;
  padding: 5px;
  border-radius: 5px;
  text-transform: uppercase;
  border: solid 1px var(--color-grey-300);
`;

export const RouteDetailsWrap = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: solid 1px var(--color-grey-300);
  padding: 1rem;
`;

export const RouteListDrag = styled.div``;
export const RouteListInfo = styled.div``;

export const Title = styled.h3`
  font-size: 1.2rem;
  color: var(--color-grey-700);
  text-transform: uppercase;

  ${(props) => props.type === "title-expander" && css``}
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  border: 1px solid var(--color-grey-300);
  border-radius: 4px;
  font-size: 0.9rem;
  &:focus {
    outline: none;
    border-color: var(--color-blue-500);
    box-shadow: 0 0 5px rgba(0, 123, 255, 0.3); // closest match – kept as is
  }
`;

export const Button = styled.button`
  padding: 0.75rem 1rem;
  background: var(--color-blue-500);
  color: var(--color-grey-0);
  border: none;
  border-radius: 4px;
  font-size: 0.9rem;
  cursor: pointer;
  margin: 0.5rem 0;
  &:hover {
    background: var(--color-blue-700);
  }
  &:disabled {
    background: var(--color-grey-300);
    cursor: not-allowed;
  }
`;

export const InstructionList = styled.ol`
  padding-left: 1.5rem;
  font-size: 1.1rem;
  color: var(--color-grey-700);
`;

export const InstructionItem = styled.li`
  margin-bottom: 0.75rem;
`;

export const SuggestionsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-300);
  border-radius: 4px;
  max-height: 200px;
  overflow-y: auto;
  position: absolute;
  width: auto;
  z-index: 1000;
`;

export const SuggestionItem = styled.li`
  padding: 0.75rem;
  cursor: pointer;
  &:hover {
    background: var(--color-grey-100);
  }
`;

export const StyledPopupContent = styled.div`
  font-size: 1.2rem;
  line-height: 2rem;
`;

export const CustomDivIcon = styled.div`
  background: transparent;
  border: none;
`;

export const MapControls = styled.div`
  display: flex;
  font-size: 1.2rem;
  gap: 1rem;
  flex-wrap: wrap;
  flex-direction: row;
`;

export const RouteListWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-y: auto;
  overflow-x: hidden;
`;
export const RouteListStyle = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  background-color: var(--color-grey-200);
  padding: 0.5rem;
  border-radius: 5px;
`;

export const DraggableListItem = styled.li`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  padding: 0.5rem;
  gap: 1rem;

  flex-direction: row;
  border-radius: 0.5rem;
  ${(props) =>
    props.type === "starting-point" &&
    css`
      background-color: green;
      color: var(--color-grey-0);
      &:hover {
        background-color: var(--color-grey-0);
        color: var(--color-grey-900);
      }
    `}
  ${(props) =>
    props.type === "destination" &&
    css`
      background-color: var(--color-grey-0);
      &:hover {
        background-color: var(--color-grey-100);
      }
    `}

  &.dragging {
    opacity: 0.5;
    background-color: var(--color-grey-200);
    border: solid 3px var(--color-blue-300);
  }
`;
export const DraggableBtn = styled.button`
  cursor: move;
  background-color: transparent;
  transition-property: box-shadow;
  transition-duration: 0.15s;
  border: none;
  background: transparent;
`;

export const CustomHtmlIconDiv = styled.div`
  width: 30px;
  height: 42px;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
  position: relative;
  border: 2px solid var(--color-grey-900);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5); // kept for shadow realism
`;

export const CustomHtmlIconTxt = styled.div`
  position: absolute;
  width: 30px;
  height: 30px;
  top: 6px;
  left: 0;
  text-align: center;
  line-height: 30px;
  font-size: 16px;
  font-weight: bold;
  color: var(--color-grey-0);
  transform: rotate(45deg);
`;

export const FloatingRouteDetails = styled.div`
  position: absolute;
  top: 10px;
  left: 50px;
  z-index: 1000; /* Ensure it appears above map tiles and markers */
  background: rgba(255, 255, 255, 0.9); /* Semi-transparent white background */
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  max-width: 200px;
  font-size: 1.2rem;
`;
