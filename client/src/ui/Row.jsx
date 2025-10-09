import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;

  ${(props) =>
    props.type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
    `}

  ${(props) =>
    props.type === "vertical" &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}

  ${(props) =>
    props.type === "vertical-cost-tracker" &&
    css`
      flex-direction: column;
      gap: 1.6rem;
      min-height: 50vh;
    `}

  ${(props) =>
    props.type === "vertical-cost-tracker-dev" &&
    css`
      justify-content: center;
      flex-direction: column;
      gap: 1.6rem;
      min-height: 50vh;
      text-align: center;
    `}

  ${(props) =>
    props.type === "sld-dashboard-vertical" &&
    css`
      flex-direction: column;
      gap: 1rem;
    `}

  ${(props) =>
    props.type === "sld-row-legend" &&
    css`
      align-items: flex-start;
      gap: 1rem;
    `}
`;
Row.defaultProps = {
  type: "vertical",
};

export default Row;
