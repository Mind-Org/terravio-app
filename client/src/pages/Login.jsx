import styled from "styled-components";
import LoginForm from "../features/authentication/LoginForm";
import Logo from "../ui/Logo";
import Heading from "../ui/Heading";
import { media } from "../styles/MediaQueries";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 1rem;

  background-color: #2f5597;
  background-image: url("/terravio_bg2.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;
  z-index: 0;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(47, 85, 151, 0.5);
    z-index: -1;
  }

  @media (max-width: ${media.md}) {
    grid-template-columns: none;
    padding: 1.5rem;
    background-position: top;
  }
`;

function Login() {
  return (
    <LoginLayout>
      <Logo location="login" />
      <Heading as="h3" type="login-heading">
        Welcome to Terravio
        <br />
      </Heading>
      <LoginForm />
    </LoginLayout>
  );
}

export default Login;
