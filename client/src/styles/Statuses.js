import styled, { css } from "styled-components";

export const priorities = {
  primary: css`
    color: rgb(27, 27, 31);
    background-color: rgba(0, 0, 0, 0.08);
  `,
  Hi: css`
    color: var(--color-grey-0);
    background-color: var(--color-red-pure);
  `,
  Low: css`
    color: rgb(27, 27, 31);
    background-color: rgba(0, 0, 0, 0.08);
  `,
};

export const fieldColors = {
  normCol: css`
    background-color: transparent;
    border-radius: 10px;
  `,
  skyCol: css`
    background-color: var(--color-sky-100);
    color: var(--color-grey-0);
    border-radius: 10px;
  `,
  warmCol: css`
    background-color: var(--color-yellow-200);
    border-radius: 10px;
  `,
  yellowCol: css`
    background-color: var(--color-yellow-pure);
    border-radius: 10px;
  `,
  greyCol: css`
    background-color: var(--color-grey-200);
    border-radius: 10px;
  `,
  darkBlCol: css`
    background-color: var(--color-blue-900);
    color: var(--color-grey-0);
    border-radius: 10px;
  `,
  oranCol: css`
    background-color: var(--color-orange-700);
    color: var(--color-grey-0);
    border-radius: 10px;
  `,
  fleshCol: css`
    background-color: var(--color-flesh-100);
    color: var(--color-grey-0);
    border-radius: 10px;
  `,
};

export const wayleaveStatus = (status) => {
  switch (status) {
    case "Wayleave Required":
      return "var(--color-grey-500)";
    case "Refused":
      return "var(--color-red-pure)";
    case "Consented":
      return "var(--color-green-700)";
    case "Engaged":
      return "var(--color-orange-700)";
    case "Leaflet Drop":
      return "var(--color-yellow-pure)";
    default:
      return "var(--color-grey-700)"; // Default color
  }
};

//====================================================== VM Civil Status

export const isLightColor = (color) => {
  const lightColors = [
    "var(--color-yellow-pure)",
    "var(--color-yellow-200)",
    "var(--color-grey-0)",
    "var(--color-blue-300)",
    "var(--color-gold-pure)",
  ];

  return lightColors.includes(color);
};
// utils/colorUtils.js
export const getTextColor = (status) => {
  const bgColor = getColorCivilStatus(status);
  return isLightColor(bgColor)
    ? "var(--color-grey-700)"
    : "var(--color-grey-0)";
};

export const DataStatus = styled.h2`
  font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  font-size: 1.2rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  padding: 2px 5px;
  border-radius: 4px;
  color: var(--color-grey-0);
  background-color: ${({ $status }) => getColorCivilStatus($status)};
  color: ${({ $status }) => getTextColor($status)};
`;

// Define the styled `Col` component for status
export const StatusCol = styled.div`
  padding: 0.5rem 1rem;
  border-radius: 5px;
  text-align: center;
  font-weight: 500;
  font-size: 1rem;
  display: grid;
  align-items: center;
  height: -webkit-fill-available;
  width: 90%;
  ${(props) => props.type === "tbl-child-header" && css``}

  ${(props) =>
    props.type === "tbl-child-row" &&
    css`
      color: ${({ $status }) => getTextColor($status)};
      background-color: ${({ $status }) => getColorCivilStatus($status)};
    `}
`;

export const statusColors = {
  1: "var(--color-yellow-pure)", // Work Raised (Yellow 200)
  2: "var(--color-orange-900)", // Pending supervisor review (Orange 900)
  3: "var(--color-yellow-300)", // Pending License approval (Yellow 300)
  4: "var(--color-blue-700)", // Ready to proceed (Blue 700)
  5: "var(--color-red-pure)", // Works Scheduled Indigo)
  6: "var(--color-grey-400)", // On Hold (Grey 400)
  7: "var(--color-indigo-800)", // WIP (Deep Indigo)
  8: "var(--color-green-400)", // Complete pending reinstatement (Green 400)
  9: "var(--color-green-pure)", // Complete (Green Pure)
  // 10: "var(--color-gold-pure)", // Pending supervisor approval (Gold)
  11: "var(--color-red-pure)", // Works Terravio rejected (Red Pure)
  12: "var(--color-blue-300)", // Works Terravio approved - as submitted (Blue 300)
  13: "var(--color-violet-pure)", // Works Terravio approved - Adjusted measure (Violet)
  14: "var(--color-red-700)", // Works VM rejected (Red 700)
  15: "var(--color-pink-pure)", // Works VM approved (Pink)
  16: "var(--color-brown-pure)", // Commercially approved (Brown)
  17: "var(--color-grey-600)", // Cancelled
  18: "var(--color-grey-500)", // Wayleave Required
  19: "var(--color-green-500)", // Wayleave secured
  20: "var(--color-red-pure)", // Wayleave rejected
};

export const getColorCivilStatus = (status) => {
  switch (status) {
    case 1:
      return statusColors[1]; // Work Raised
    case 2:
      return statusColors[2]; // Pending supervisor review
    case 3:
      return statusColors[3]; // Pending License approval
    case 4:
      return statusColors[4]; // Ready to proceed
    case 5:
      return statusColors[5]; // Works Scheduled
    case 6:
      return statusColors[6]; // On Hold
    case 7:
      return statusColors[7]; // WIP
    case 8:
      return statusColors[8]; // Complete pending reinstatement
    case 9:
      return statusColors[9]; // Complete
    // case 10:
    //   return "var(--color-gold-pure)"; // Pending supervisor approval
    case 11:
      return statusColors[11]; // Works Terravio rejected
    case 12:
      return statusColors[12]; // Works Terravio approved - as submitted
    case 13:
      return statusColors[13]; // Works Terravio approved - Adjusted measure
    case 14:
      return statusColors[14]; // Works VM rejected
    case 15:
      return statusColors[15]; // Works VM approved
    case 16:
      return statusColors[16]; // Commercially approved
    case 17:
      return statusColors[17]; // Cancelled
    case 18:
      return statusColors[18]; // Wayleave Required
    case 19:
      return statusColors[19]; // Wayleave secured
    case 20:
      return statusColors[20]; // Wayleave rejected
    default:
      return "var(--color-grey-no-status)"; // Default (Black)
  }
};

//==========================================================Color Assignement for SLD

export const isDarkColor = (color) => {
  const darkColors = [
    "var(--color-green-700)",
    "var(--color-blue-450)",
    "var(--color-blue-450)",
    "var(--color-grey-500)",
    "var(--color-red-pure)",
    "var(--color-blue-500)",
    "var(--color-violet-pure)",
    "var(--color-grey-900)",
  ];

  return darkColors.includes(color);
};
// utils/colorUtils.js
export const TextColorForNetworkSLD = ({ $dependency_status_color }) => {
  return isDarkColor($dependency_status_color)
    ? "var(--color-grey-0)"
    : "var(--color-grey-700)";
};

export const feeder_cabling_status = {
  0: "var(--color-grey-900)", // N/A
  1: "var(--color-orange-200)", // Pending
  2: "var(--color-blue-500)", // Partial
  3: "var(--color-violet-100)", // On-Hold
  4: "var(--color-red-pure)", // Blockage
  5: "var(--color-green-700)", // Complete
  6: "var(--color-red-pure)", // Route Issue - WIP
  7: "var(--color-blue-500)", // Partial - Pending Proposed Civils
  8: "var(--color-red-pure)", // Route Issue - Access
  9: "var(--color-red-pure)", // Route Issue – Congested Duct
  10: "var(--color-red-pure)", // Route Issue – TM Required
  11: "var(--color-violet-pure)", // Existing Fibre
  12: "var(--color-violet-pure)", // New Developments Fibre
  13: "var(--color-blue-500)", // MDU Fibre
};
// for the undefined cabling_status : helpers.js - resolveCssVar function var(--color-grey-900)

export const splice_reel_end = {
  1: "var(--color-blue-450)", // Yes | True - Splice Joint
  2: "var(--color-orange-200)", // No | False - Loop Joint
};
