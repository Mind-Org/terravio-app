import styled from "styled-components";
import ButtonIcon from "./ButtonIcon";
import { useNavigate } from "react-router-dom";
import { HiArrowRightOnRectangle, HiOutlineUser } from "react-icons/hi2";
import { manualLogout } from "../services/arcgisAuth";
import DarkModeToggle from "./DarkModeToggle";

const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.8rem;
  align-items: center;
`;

function HeaderMenu() {
  const navigate = useNavigate();

  const handleLogout = () => {
    manualLogout();
  };

  return (
    <StyledHeaderMenu>
      <li>
        <ButtonIcon onClick={() => navigate("/account")} title="Account">
          <HiOutlineUser />
        </ButtonIcon>
      </li>
      <li>
        <DarkModeToggle />
      </li>
      <li>
        <ButtonIcon onClick={handleLogout}>
          <HiArrowRightOnRectangle />
        </ButtonIcon>
      </li>
    </StyledHeaderMenu>
  );
}

export default HeaderMenu;
