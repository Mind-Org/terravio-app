import Stat from "./Stat";
import { IoSpeedometerOutline } from "react-icons/io5";
import {
  MdOutlineCancel,
  MdOutlineNotificationImportant,
  MdOutlineWorkHistory,
} from "react-icons/md";
import { MdOutlineReviews } from "react-icons/md";
import { MdOutlineApproval } from "react-icons/md";
import { MdOutlineContentPasteGo } from "react-icons/md";
import { MdOutlineWorkOutline } from "react-icons/md";
import { GrInProgress, GrSecure } from "react-icons/gr";
import { MdOutlineIncompleteCircle } from "react-icons/md";
import { MdOutlineWrongLocation } from "react-icons/md";
import { HiOutlineClipboardCheck } from "react-icons/hi";
import { MdOutlineBackHand } from "react-icons/md";
import { PiHandDepositLight } from "react-icons/pi";
import styled from "styled-components";

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.6rem;

  /* Make JobPack Count span all columns */
  & > div:first-child {
    grid-column: span 4;
  }

  @media (max-width: 1200px) {
    grid-template-columns: repeat(1, 1fr); /* 3 columns for medium screens */

    & > div:first-child {
      grid-column: span 3; /* JobPack Count still spans full row */
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(1, 1fr); /* 2 columns for small screens */

    & > div:first-child {
      grid-column: span 2;
    }
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr; /* 1 column for extra small screens */

    & > div:first-child {
      grid-column: span 1;
    }
  }
`;

const JobPackStat = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2rem;
  gap: 20px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
`;

const JobPackValue = styled.p`
  font-size: 4rem;
  font-weight: 700;
  color: var(--color-grey-700);
`;

function Stats({ civilsStatus }) {
  // Define status icon mappings
  const statusIcons = {
    1: <MdOutlineWorkHistory />,
    2: <MdOutlineReviews />,
    3: <MdOutlineApproval />,
    4: <MdOutlineContentPasteGo />,
    5: <MdOutlineWorkOutline />,
    6: <MdOutlineBackHand />,
    7: <GrInProgress />,
    8: <PiHandDepositLight />,
    9: <MdOutlineIncompleteCircle />,
    10: <MdOutlineApproval />,
    11: <MdOutlineWrongLocation />,
    12: <HiOutlineClipboardCheck />,
    13: <HiOutlineClipboardCheck />,
    14: <MdOutlineWrongLocation />,
    15: <HiOutlineClipboardCheck />,
    16: <HiOutlineClipboardCheck />,
    17: <MdOutlineCancel />,
    18: <MdOutlineNotificationImportant />,
    19: <GrSecure />,
    20: <MdOutlineCancel />,
  };

  // Define status colors
  const statusColors = {
    1: "yellow",
    2: "yellow",
    3: "yellow",
    4: "blue",
    5: "blue",
    6: "orange",
    7: "blue",
    8: "green",
    9: "green",
    10: "yellow",
    11: "red",
    12: "blue",
    13: "blue",
    14: "red",
    15: "blue",
    16: "blue",
    17: "red",
    18: "yellow",
    19: "blue",
    20: "red",
  };

  const totalCivilStatus = civilsStatus
    .filter((status) => status.count !== 0)
    .reduce((sum, status) => sum + status.count, 0);

  return (
    <StatsGrid>
      {/* Special row for JobPack Count */}
      <JobPackStat>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <IoSpeedometerOutline size={48} color="var(--color-vm-color)" />
          <h5
            style={{
              fontSize: "1.6rem",
              textTransform: "uppercase",
              color: "var(--color-vm-color)",
            }}
          >
            JobPack Count
          </h5>
        </div>
        <JobPackValue>{totalCivilStatus || 0}</JobPackValue>
      </JobPackStat>

      {/* Dynamically generate Stat components */}
      {civilsStatus
        .filter(({ count }) => count > 0)
        .map(({ code, label, count }) => (
          <Stat
            key={code}
            title={label}
            color={statusColors[code]}
            icon={statusIcons[code]}
            value={count}
            code={code}
            style={{ cursor: "pointer" }} // Make it look clickable
          />
        ))}
    </StatsGrid>
  );
}

export default Stats;
