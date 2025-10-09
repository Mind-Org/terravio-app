import { Button } from "../../styles/ReportStyles";
import Heading from "../../ui/Heading";

import { AiOutlineLogout } from "react-icons/ai";

function CostTrackerUsers() {
  const usersAuth = JSON.parse(localStorage.getItem("usersAuthCT"));

  const handleLogout = () => {
    localStorage.removeItem("usersAuthCT");
    window.location.reload(); // Refresh to re-evaluate protected route
  };

  if (!usersAuth) return null;

  return (
    <>
      <Heading as="h4" $size="small">
        Welcome, {usersAuth?.firstName || usersAuth?.email.split("@")[0]}
      </Heading>
      <Button onClick={handleLogout}>
        Log-out Cost Tracker
        <AiOutlineLogout />
      </Button>
    </>
  );
}

export default CostTrackerUsers;
