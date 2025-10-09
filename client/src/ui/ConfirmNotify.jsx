import styled from "styled-components";
import Button from "./Button";
import Heading from "./Heading";

const StyledConfirmNotify = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & p {
    color: var(--color-grey-500);
    margin-bottom: 1.2rem;
  }

  & ul {
    color: var(--color-grey-500);
    margin: 0;
    padding-left: 1.6rem;
    list-style-type: disc;
  }

  & li {
    margin-bottom: 0.5rem;
    line-height: 1.4;
    font-size: 1.4rem;
    color: var(--color-red-700);
  }

  & div.actions {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

function ConfirmNotify({ fieldName, onCloseModal, showMsg }) {
  return (
    <StyledConfirmNotify>
      <Heading as="h3">Please Resolve the Following Before Assignment:</Heading>
      {showMsg}
      <div className="actions">
        <Button $variation="primary" onClick={onCloseModal}>
          OK
        </Button>
      </div>
    </StyledConfirmNotify>
  );
}

export default ConfirmNotify;
