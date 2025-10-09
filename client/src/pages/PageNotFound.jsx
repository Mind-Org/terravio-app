import styled from "styled-components";
import Heading from "../ui/Heading";
import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";
import { MdOutlineHome } from "react-icons/md";

const StyledPageNotFound = styled.main`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.8rem;
`;

const Box = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 4.8rem;
  max-width: 60rem;
  width: 100%;
  text-align: center;
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.05);

  & h1 {
    margin-bottom: 2.4rem;
    font-size: 2.4rem;
  }

  & p {
    margin-bottom: 3.2rem;
    font-size: 1.6rem;
    color: var(--color-grey-600);
  }
`;

const Emoji = styled.div`
  font-size: 4rem;
  margin-bottom: 1.6rem;
`;

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <StyledPageNotFound>
      <Box>
        <Emoji>🚫</Emoji>
        <Heading as="h1">Page not found</Heading>
        <p>
          The page you are trying to access doesn’t exist or has been moved.
        </p>
        <Button onClick={() => navigate("/")}>
          <MdOutlineHome /> Go to Homepage
        </Button>
      </Box>
    </StyledPageNotFound>
  );
}

export default PageNotFound;
