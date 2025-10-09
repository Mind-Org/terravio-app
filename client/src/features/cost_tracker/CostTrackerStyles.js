import { Link } from "react-router-dom";
import styled, { css } from "styled-components";
import { media } from "../../styles/MediaQueries";

export const CheckboxContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  input[type="checkbox"] {
    width: 15px;
    height: 15px;
    border: 2px solid black;
  }
`;

export const CostTrackerControls = styled.div`
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 1rem;
`;

export const StyledLink = styled(Link)`
  color: var(--color-blue-700);
  text-decoration: underline;
`;

export const FilterAreaTracker = styled.div`
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(1, 1fr);
  width: 100%;

  /* ≥ 480px: 2 columns */
  @media screen and (min-width: ${media.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media screen and (min-width: ${media.md}) and (max-width: ${media.xl}) {
    grid-template-columns: repeat(3, 1fr);
    width: 100%;
  }

  @media screen and (min-width: ${media.xl}) {
    grid-template-columns: repeat(4, 1fr);
    width: initial;
  }

  ${(props) =>
    props.type === "sld-table-operations" &&
    css`
      grid-template-columns: 2rem repeat(3, 1fr) !important;
      width: initial;
    `}
`;

export const ContainerControls = styled.div`
  display: flex;
  font-size: 2rem;
  color: var(--color-nbi-color);
`;
