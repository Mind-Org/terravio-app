import styled, { css } from "styled-components";
import { media } from "../styles/MediaQueries";
import { useDarkMode } from "../context/DarkModeContext";
import { Link } from "react-router-dom";

const StyledLogo = styled.div`
  text-align: center;
  display: ${(props) => (props.$location === "header" ? "none" : "flex")};
  justify-content: ${(props) =>
    props.$location === "login" ? "center" : "initial"};
  padding: 1rem 2.4rem;

  ${(props) =>
    props.$location === "login" &&
    css`
      display: "flex";

      @media screen and (max-width: ${media.md}) {
        padding: 0px;
      }
    `}

  ${(props) =>
    props.$location === "sidebar" &&
    css`
      @media screen and (max-width: ${media.md}) {
        padding: 1rem 5rem;
        display: flex;
        flex-direction: row;
        align-items: center;
      }
    `}
`;

const Img = styled.img`
  height: 5rem;
  width: auto;
  filter: ${(props) =>
    // control darkmode and lightmode
    props.$isDarkMode
      ? "invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(150%) contrast(100%)"
      : "none"};
  transition: filter 0.3s ease-in-out;
  vertical-align: middle;
`;

const HrDivider = styled.hr`
  margin: 0px 10px;
  flex-shrink: 0;
  border-width: 0px thin 0px 0px;
  border-style: solid;
  border-color: rgba(110, 109, 109, 0.12);
  height: auto;
  align-self: stretch;
`;

function Logo({ location }) {
  const { isDarkMode } = useDarkMode();

  return (
    <StyledLogo $location={location}>
      <Link to="/">
        <Img
          src="/ENTEGRO-LOGO-RGB-2.png"
          alt="Logo"
          $isDarkMode={isDarkMode}
        />
      </Link>
      <HrDivider />
      <Img src="/Virgin_Media.svg" alt="Logo" $isDarkMode={isDarkMode} />
    </StyledLogo>
  );
}

export default Logo;
