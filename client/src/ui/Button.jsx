import styled, { css } from "styled-components";
import { media } from "../styles/MediaQueries";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  `,
  medium: css`
    font-size: 1.1rem;
    padding: 0.6rem 1.2rem;
    font-weight: 500;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;

    @media screen and (max-width: ${media.md}) {
      font-size: 1.3rem;
    }
  `,
  geoloc_size: css`
    font-size: 1.1rem;
    padding: 0.6rem 1rem;
    font-weight: 500;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
  `,
};

const variations = {
  primary: css`
    color: var(--color-brand-50);
    background-color: var(--color-blue-900);

    &:disabled {
      background-color: var(--color-grey-300) !important;
      color: var(--color-grey-0);
    }
    &:hover {
      background-color: var(--color-brand-700);
    }
  `,
  secondary: css`
    color: var(--color-grey-600);
    background: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
  success: css`
    color: var(--color-grey-0);
    background-color: var(--color-green-700);

    &:hover {
      color: var(--color-grey-800);
      background-color: var(--color-green-100);
    }
  `,
  danger: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);
    font-size: 1rem;
    &:hover {
      background-color: var(--color-red-800);
    }
  `,

  geoloc: css`
    color: var(--color-blue-900);
    background-color: transparent;
    border: none;
    outline: none;
    &:focus {
      outline: none;
      border: none;
    }
  `,
};

const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  ${(props) => sizes[props.$size]}
  ${(props) => variations[props.$variation]}

  ${(props) =>
    props.type === "login-form" &&
    css`
      border-radius: 100px;
      border: solid 2px var(--color-grey-0);
    `}
`;

Button.defaultProps = {
  $variation: "primary",
  $size: "medium",
};
export default Button;
