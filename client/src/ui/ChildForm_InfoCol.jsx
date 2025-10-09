import styled from "styled-components";
import { media } from "../styles/MediaQueries";
import { fieldColors } from "../styles/Statuses";

const StyledFormCol = styled.div`
  display: grid;
  align-items: baseline;
  grid-template-columns: 15rem 1fr;
  padding: 0.2rem 1rem;
  gap: 0.5rem;
  ${(props) => fieldColors[props.$fieldColor]}

  select, input, textarea {
    color: var(--color-grey-700);
  }

  &:first-child {
    padding-top: 0;

    @media screen and (max-width: ${media.md}) {
      padding: 0.5rem 1rem;
      border-top: 1px solid var(--color-grey-100);
    }
  }

  &:last-child {
    padding-bottom: 0.5rem;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

StyledFormCol.defaultProps = {
  $fieldColor: "normCol",
};

const Label = styled.label`
  font-size: 1rem;
  font-weight: 500;
`;

export function ChildForm_InfoCol({ label, fieldColor, children }) {
  return (
    <StyledFormCol $fieldColor={fieldColor}>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
    </StyledFormCol>
  );
}
