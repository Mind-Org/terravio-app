import styled from "styled-components";
import LoginForm from "../features/authentication/LoginForm";
import Logo from "../ui/Logo";
import Heading from "../ui/Heading";
import { SiEsri } from "react-icons/si";
import { media } from "../styles/MediaQueries";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 1rem;
  background-color: var(--color-grey-50);

  @media (max-width: ${media.md}) {
    grid-template-columns: none;
    padding: 1.5rem;
  }
`;

function Login() {
  return (
    <LoginLayout>
      <Logo location="login" />
      <Heading as="h3" type="login-heading">
        Welcome to the Civil Works Manager
        <br />
        <SiEsri />
      </Heading>
      <LoginForm />
    </LoginLayout>
  );
}

export default Login;
