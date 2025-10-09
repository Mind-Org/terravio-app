import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { HiOutlineMapPin } from "react-icons/hi2";
import { MdOutlineDashboard, MdOutlineEngineering } from "react-icons/md";
import { TbReport } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";
import { media } from "../styles/MediaQueries";
import { FaChartGantt, FaDiagramProject } from "react-icons/fa6";
import { SiArcgis, SiPivotaltracker } from "react-icons/si";

const NavContainer = styled.nav`
  padding: 0.2rem;
  padding-left: 0rem;
  padding-bottom: 0rem;
  border-top-right-radius: 10px;
  background-color: var(--color-grey-50);
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  background: linear-gradient(
    to right,
    var(--color-entegro-900),
    var(--color-vm-color)
  );

  background-clip: padding-box;
  -webkit-background-clip: padding-box;

  /* @media (max-width: ${media.md}) {
    padding-top: 1.5rem;
  } */
`;
const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1.5rem 2.4rem;
  border-top-right-radius: 10px;
  background-color: var(--color-grey-50);
  flex: 1;
  min-height: 0;
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.2rem;
    font-weight: 500;
    padding: 0.9rem 2.4rem;
    transition: all 0.3s;
  }

  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-entegro-900);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-entegro-900);
  }
`;

function MainNav() {
  return (
    <NavContainer role="nav">
      <NavList>
        <span>MENU</span>
        <li>
          <StyledNavLink to="/dashboard">
            <MdOutlineDashboard />
            <span>Dashboard</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/civils">
            <MdOutlineEngineering />
            <span>Civil Works</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/license_report">
            <TbReport />
            <span>License Report</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/civils_schedule">
            <FaChartGantt />
            <span>Civils Schedule</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/cost_tracker">
            <SiPivotaltracker />
            <span>Cost Tracker</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/map">
            <SiArcgis />
            <span>Web Map</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/open_map">
            <HiOutlineMapPin />
            <span>Route Analysis</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/sld">
            <FaDiagramProject />
            <span>SLD</span>
          </StyledNavLink>
        </li>
        <span>OTHERS</span>
        <li>
          <StyledNavLink to="/account">
            <CgProfile />
            <span>Account</span>
          </StyledNavLink>
        </li>
        {/* <li>
          <StyledNavLink to="/users">
            <HiOutlineUsers />
            <span>Users</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/settings">
            <IoSettingsOutline />
            <span>Settings</span>
          </StyledNavLink>
        </li> */}
      </NavList>
    </NavContainer>
  );
}

export default MainNav;
