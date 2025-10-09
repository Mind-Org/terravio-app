import styled, { css } from "styled-components";
import Logo from "./Logo";
import { media } from "../styles/MediaQueries";
import HeaderMenu from "./HeaderMenu";
import UserAvatar from "../features/authentication/UserAvatar";
import Heading from "./Heading";
// import NotificationBell from "./NotificationBell";

const StyledHeader = styled.header`
  background-color: var(--color-grey-monday);
  padding: 1rem 3.8rem;
  height: 7rem;
  font-size: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media screen and (max-width: ${media.md}) {
    padding: 1rem 2.8rem;
    span {
      display: none;
    }
  }
`;

export const ResponsiveLogo = styled.div`
  ${(props) =>
    props.type === "header_logo" &&
    css`
      @media screen and (max-width: ${media.md}) {
        display: none;
      }
    `}
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  position: relative;
`;
function Header() {
  return (
    <StyledHeader>
      <LeftSection>
        <ResponsiveLogo type="header_logo">
          <Logo location="header" />
          <Heading as="h1">Entegro Civil Works Manager</Heading>
        </ResponsiveLogo>
      </LeftSection>
      <RightSection>
        {/* Notification Bell */}
        {/* <NotificationBell /> */}
        {/* User Avatar & Header Menu */}
        <UserAvatar />
        <HeaderMenu />
      </RightSection>
    </StyledHeader>
  );
}

export default Header;
