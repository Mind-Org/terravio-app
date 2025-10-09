import { IoWarning } from "react-icons/io5";
import styled, { css } from "styled-components";

export const ParagSVGStyle = styled.p`
  font-size: 1.1rem;
  font-weight: 500;
  line-height: 1.5rem;

  ${(props) =>
    props.type === "sld-expander-label" &&
    css`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;
      color: var(--color-grey-900);

      & svg {
        width: 1.5rem !important;
        height: 1.5rem !important;
        color: var(--color-grey-900) !important;
      }
    `}

  strong {
    display: block;
    font-weight: 600;
    color: var(--color-grey-500);
    line-height: 1.4rem;
  }

  & svg {
    width: 1.4rem;
    height: 1.4rem;
    color: var(--color-red-pure);
    transition: all 0.3s;
    vertical-align: middle;
  }
  & span {
    font-size: 1rem;
    color: var(--color-red-pure);
  }
`;

export function DataCardInfo({ label, data_field, style }) {
  return (
    <>
      <ParagSVGStyle style={style}>
        {label && <strong>{label}</strong>}
        {data_field !== null &&
        data_field !== undefined &&
        data_field !== "" ? (
          data_field
        ) : (
          <>
            <IoWarning />
            <span>Not set</span>
          </>
        )}
      </ParagSVGStyle>
    </>
  );
}
