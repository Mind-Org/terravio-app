import styled, { css, keyframes } from "styled-components";
import { media } from "../../styles/MediaQueries";
import { TextColorForNetworkSLD } from "../../styles/Statuses";

export const Container = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: 1fr;
  grid-template-rows: auto 1fr;
  gap: 1rem;
`;

export const ContainerNetwork = styled.div`
  width: 100%;
  height: 700px;
  border-radius: var(--border-radius-sm);
  border: solid 2px var(--color-grey-300);
  display: flex;
  background-color: var(--color-grey-200);
  box-shadow: inset 0 4px 15px rgba(0, 0, 0, 0.15);
  position: relative; /* Add this to make absolute positioning of LegendContainer work */
`;

export const SLDNetworkWrapper = styled.div`
  flex: 1;
  margin: 0;
  overflow: hidden;
`;

export const MessageContainer = styled.div`
  padding: 20px;
  text-align: center;
  width: 100%;
  opacity: ${(props) => (props.$dimmed ? 0.7 : 1)};
  font-size: 1.1rem;
  font-weight: 600;
`;

export const AttributeList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 2rem;
  margin-left: 2.5rem;
`;

export const AttributeItem = styled.li`
  font-size: 1.2rem;
`;

export const NetworkTable = styled.div`
  display: grid;
  border-radius: 5px;
  overflow: hidden;

  @media screen and (max-width: ${media.md}) {
    grid-template-columns: 1fr;
  }

  @media screen and (max-width: ${media.sm}) {
    grid-template-columns: 1fr;
  }

  /* Each Row */
  > div {
    display: contents; /* makes Row’s children behave like grid cells */
  }

  div {
    border-bottom: 1px inset rgba(0, 0, 0, 0.5);
    border-right: 1px inset rgba(0, 0, 0, 0.5);
    padding: 0.5rem 1rem;

    p {
      margin: 0;
      font-size: 0.95rem;

      strong {
        font-weight: 600;
        color: var(--color-grey-600);
      }

      span {
        color: var(--color-red-600);
      }
    }
  }

  /* remove right border on last column */
  div > *:nth-child(2n) {
    border-right: none;
  }

  /* remove bottom border on last row */
  > div:last-child > * {
    border-bottom: none;
    padding-bottom: 0.5rem;
  }

  ${(props) =>
    props.type === "child-build-change-request" &&
    css`
      font-size: 1rem;
      background-color: var(--color-yellow-100);
      grid-template-columns: 1fr 2fr;
    `}

  ${(props) =>
    props.type === "child-network-dependencies" &&
    css`
      width: 50%;
      font-size: 1rem;
      letter-spacing: 0.1rem;
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 5px;
      background-color: ${({ $dependency_status_color }) =>
        $dependency_status_color};
      color: ${($dependency_status_color) =>
        TextColorForNetworkSLD($dependency_status_color)};
      box-shadow: 0 -1px 5px inset;
      grid-template-columns: minmax(120px, 0.5fr) 2fr;
    `}
`;

/**********SLD Legends *********/
const fadeInUp = keyframes`
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
`;

export const LegendContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 0.5rem;
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  background: transparent;

  opacity: 0;
  ${({ $visible }) =>
    $visible &&
    css`
      animation: ${fadeInUp} 0.6s ease forwards;
    `}
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  opacity: 0.7;
`;

export const LegendLine = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 35px;
  height: 2px;
  border-radius: 2px;
  background-color: ${(props) => props.$color};
  border: ${(props) =>
    `${props.$isDashed ? "2px dashed" : "1px solid"} ${props.$color}`};
  background: transparent;
`;

export const LegendOval = styled.div`
  width: 30px;
  height: 10px;
  border-radius: 100px;
  background-color: ${(props) => props.$color};
  border: solid 1px var(--color-grey-900);
`;

export const LegendLabel = styled.span`
  white-space: nowrap;
  font-size: 0.8rem !important;
`;

export const EmptyData = styled.div`
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-500);
  font-size: 1.2rem;
`;
