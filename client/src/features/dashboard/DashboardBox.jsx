import styled, { css } from "styled-components";

const DashboardBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 3.2rem;

  ${(props) =>
    props.type === "sld-dashboard-box" &&
    css`
      padding: 1rem;
      min-height: 300px;
    `}
  ${(props) =>
    props.type === "sld-dashboard-counter" &&
    css`
      padding: 1rem;
      font-size: 0.9rem;
      letter-spacing: -0.2px;
      text-align: center;
      gap: 0.05rem !important;
      & label {
        font-weight: bold;
      }
    `}

  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

export default DashboardBox;
