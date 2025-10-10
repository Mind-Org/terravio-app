import styled, { css } from "styled-components";
import { media } from "../styles/MediaQueries";

export const StyledForm = styled.div`
  display: grid;
  gap: 1rem;
  margin-top: 2rem;

  ${(props) =>
    props.type === "assessment-form" &&
    css`
      grid-template-columns: 1fr 1fr;
      textarea {
        height: 14.1rem;
      }
    `}

  ${(props) =>
    props.type === "common-form" &&
    css`
      grid-template-columns: 1fr 1fr;
    `}

  ${(props) =>
    props.type === "civil-form" &&
    css`
      grid-template-columns: 1fr 1fr;
      background-color: var(--color-blue-200);
      margin: 1rem 0;
      padding: 5px;
      border-radius: 5px;
      textarea {
        height: 11rem;
      }
    `}

    ${(props) =>
    props.type === "costtracker-form" &&
    css`
      grid-template-columns: 1fr 1fr;
      background-color: none;
      margin: 1rem 0;
      padding: 5px;
      border-radius: 5px;
      textarea {
        height: 11rem;
      }
    `}

  ${(props) =>
    props.type === "civil-form-vmk_web_app" &&
    css`
      grid-template-columns: 1fr 1fr;
      background-color: var(--color-green-200);
      margin: 1rem 0;
      padding: 5px;
      border-radius: 5px;
      textarea {
        height: 10rem;
      }
    `}

  @media screen and (max-width: ${media.md}) {
    display: block;
  }
`;

export const StyledCols = styled.div`
  display: grid;
  align-content: flex-start;
`;

export const StyledColControl = styled.div`
  grid-column: span 2;
  display: flex;
  justify-content: flex-end;
  padding: 0.5rem 0;
  margin-top: 1rem;
  background-color: var(--color-grey-200);
  border-radius: 10px;

  &:last-child {
    padding-bottom: 0;
  }
`;

const Form = styled.form`
  ${(props) =>
    props.type === "regular" &&
    css`
      padding: 2.4rem 4rem;

      /* Box */
      background-color: rgba(122, 168, 248, 0.5);
      border: solid 2px var(--color-grey-400);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
      border-radius: var(--border-radius-md);
    `}

  ${(props) =>
    props.type === "modal" &&
    css`
      /* width: 80rem; */
      width: 100%;
    `}
    
  overflow: hidden;
  font-size: 1.4rem;
`;

Form.defaultProps = {
  type: "regular",
};

export default Form;
