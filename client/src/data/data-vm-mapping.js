//*************************************Civil Status mapping**************************************//

export const civilStatusMap = {
  1: "Work Raised",
  2: "Pending supervisor review",
  3: "Pending License approval",
  4: "Ready to proceed",
  5: "Works Scheduled",
  6: "On Hold",
  7: "WIP",
  8: "Complete pending reinstatement",
  9: "Complete",
  11: "works Terravio rejected",
  12: "works Terravio approved - as submitted",
  13: "works Terravio approved - Adjusted measure",
  14: "Works VM rejected",
  15: "Works VM approved",
  16: "Commercially approved",
  17: "Cancelled",
  18: "Wayleave Required",
  19: "Wayleave secured",
  20: "Wayleave rejected",
};
export const getCivilStatusValue = (statusCode) =>
  civilStatusMap[statusCode] || "Unknown Status";

//----Quality Check:-----

const qc_work_status = {
  1: "Trench",
  2: "Chamber construction/upgrade",
  3: "Reinstatement",
  4: "Remedial civils",
  5: "Cabinet construction",
  6: "Trial Hole",
  7: "Blockage",
  8: "Snag works",
};
export const getQCWorkStatusValue = (statusCode) =>
  qc_work_status[statusCode] || "Unknown Status";

//**********************Fibre Duct : VMK_DES_${endpointOltName}_Fibre%20Duct/FeatureServer/0/query mapping**********************//

// features table header column for /fibre_ducts/
const fibre_duct_surface = {
  1: "Grass/verge",
  2: "Footway",
  3: "Carriageway",
  4: "Other - add comment",
};
export const getFibreDuct_Surface = (statusCode) =>
  fibre_duct_surface[statusCode];

const fibre_duct_ductuse = {
  1: "Drop duct",
  2: "Distribution duct",
};
export const getFibreDuct_Ductuse = (statusCode) =>
  fibre_duct_ductuse[statusCode];

const fibre_duct_owner = {
  1: "Virgin Media",
  2: "eir",
  3: "Other",
  4: "ENET",
  5: "BT",
  6: "ESB",
};
export const getFibreDuctOwner = (statusCode) => fibre_duct_owner[statusCode];

const fibre_duct_rc_type = {
  1: "Minor",
  2: "Major",
  3: "N/A",
};
export const getFibreDuct_RCType = (statusCode) =>
  fibre_duct_rc_type[statusCode];

const fibre_duct_duct_provi = {
  1: "Required",
  2: "Not required",
  3: "Duct proved",
  4: "Other - add comment",
};
export const getFibreDuct_DuctProvi = (statusCode) =>
  fibre_duct_duct_provi[statusCode];

const fibre_duct_distductsi = {
  2: "1x 110mm",
  3: "2x 110mm",
  4: "3x 110mm",
  5: "4x 110mm",
  6: "1x 63mm",
  7: "Other - add comment",
  8: "1x 50mm",
  9: "1x 150mm",
  10: "2x 150mm",
  11: "Drop - 30mm",
  12: "Drop - 40mm",
  13: "Drop - 50mm",
  14: "Drop Direct buried",
  15: "Drop - 10mm",
  16: "Other - add comment",
  17: "1x100mm",
  18: "2x100mm",
};
export const getFibreDuct_DistDuctsi = (statusCode) =>
  fibre_duct_distductsi[statusCode];

const fibre_duct_ductroped = {
  99: "Drop duct (not dist)",
  1: "Yes",
  2: "No",
  3: "Unable to determine",
};
export const getFibreDuct_Ductroped = (statusCode) =>
  fibre_duct_ductroped[statusCode];

const fibre_duct_duct_proving_status = {
  1: "DP Not Required",
  2: "Pending DP",
  3: "Fail – Civils Required",
  4: "Fail – Doesn’t exist",
  5: "DP Complete",
  6: "Civils Carried Out – Complete",
};
export const getFibreDuct_DuctProvingStatus = (statusCode) =>
  fibre_duct_duct_proving_status[statusCode];

//**********************BEGIN Chambers : VMK_DES_${endpointOltName}_Chambers/FeatureServer/0/query mapping**********************//

// features table header column for /chambers/

const chamber_ch_type = {
  1: "FW1",
  2: "FW2",
  3: "FW3",
  4: "FW4/JB4",
  5: "FW5/JB5",
  6: "FW6/JB6",
  7: "Round Chamber",
  8: "Non Standard Chamber",
  10: "FW10 (JB4C)",
  11: "CW1",
  12: "CW2",
  14: "CW4",
  15: "JB4A (2 lids)",
  16: "JB4B (3 lids)",
  17: "Elkington",
};
export const getChamber_CHType = (statusCode) => chamber_ch_type[statusCode];

const chamber_owner = {
  1: "Virgin Media",
  2: "EIR shared",
  3: "other - add comment",
  4: "EIR PIA",
  5: "ENET",
  6: "BT",
  7: "ESB",
};
export const getChamber_Owner = (statusCode) => chamber_owner[statusCode];

const chamber_surface = {
  1: "Grass/verge",
  2: "Footway",
  3: "Carriageway",
  4: "Cobble",
};
export const getChamber_Surface = (statusCode) => chamber_surface[statusCode];

const chamber_remedial_civils = {
  1: "N/A",
  2: "Demolish and replace (with similar)",
  3: "Demolish and replace (with Different)",
  4: "Replace cover and frame",
  5: "Reset cover and frame",
  6: "Desilt",
  7: "Pump out",
};
export const getChamber_RemedialCivils = (statusCode) =>
  chamber_remedial_civils[statusCode];

//**********************BEGINBlockages : VMK_SRV_${endpointOltName}_Blockages/FeatureServer/0/query mapping**********************//

// features table header column for /blockages/

const blockage_status = {
  1: "Outstanding",
  2: "In Progres",
  3: "Completed",
  4: "Checked by supervisor",
  5: "Cancelled",
};
export const getBlockage_Status = (statusCode) => blockage_status[statusCode];

//**********************END Blockages : VMK_SRV_${endpointOltName}_Blockages/FeatureServer/0/query mapping**********************//

//***************************************************vmk_web_app for CreateCivilForm domain fields******************************************** */

export const vmk_spec_license_stip = {
  1: "Standard working hours",
  2: "Out of hours",
};

export const vmk_license_status = {
  1: "NTIC",
  2: "Not Required",
  3: "Cancelled",
  4: "On Hold",
  5: "Draft on MRL - TMP requested",
  6: "Submitted",
  7: "Processing",
  8: "Agreement",
  9: "Application",
  10: "Conditioning",
  11: "Deleted",
  12: "Granted",
  13: "License Valid",
  14: "Validity Expired",
  15: "License Closeout",
  16: "Refused",
  17: "T5 in Review",
  18: "T5 Submitted",
  19: "T5 Certification",
  20: "T5 Certification Rejected",
  21: "T5 Rejected",
  22: "T5 Sign-off",
  23: "Guarantee Period",
  24: "Closed Licence",
  25: "Withdrawn",
};

export const vmk_civils_crew = {
  1: "WKS Civils 1 - Declan Lawlor (ROAR)",
  2: "WKS Civils 2 - Pathrick Kelly",
  3: "WKS Civils 3  - Keelan Doyle (ROAR)",
  4: "616 Civils Team 9 - Colm Kelly (ROAR)",
  5: "616 Civils Team 10 - Stephen Gleason (Roar)",
  6: "616 Civils Team 11 - Ronan Kelly (ROAR)",
  7: "616 Civils Team 12- Snag - Clean-up Team - Alan Clare",
  8: "LCL-14 - David Keogh",
  9: "RNC - 15 - Paul Cosgrove",
  10: "RNC - 16 - Marius Bogdan",
  11: "RNC - 17 - Stephen Walsh - VAC-EX Team",
  12: "CTS Civils 7 - Brendan Travers",
  13: "CTS Civils 8 - Gary Blessing (ROAR)",
  14: "RNC - 18 - John Hughes",
  15: "CCL - 19",
  16: "CCL - 20",
  17: "Freeflow",
  18: "Viae",
  19: "Artur Bryzek",
};

export const vmk_commercial_status = {
  0: "0. Query with VM",
  1: "1. Complete - for invoice",
  2: "2. Complete - cannot charge VM",
  3: "3 Contractor Paid - AFP pending (Snags)",
  4: "4. Invoiced - AFP to VM",
  5: "5. Partial invoice to VM",
  6: "6. Invoiced - complete",
  7: "7. Moved to Deductions",
};

export const vmk_uplift = {
  0: "N/A",
  1: "Mon-Fri Daytime – Restricted Hours (30%)",
  2: "Mon-Fri Evening – Non-Restricted Hours (40%)",
  3: "Saturday – Non-Restricted Hours (40%)",
  4: "Sunday - Non-Restricted Hours (50%)",
  5: "Monday to Sunday Evening – Restricted Hours (70%)",
  6: "Handling Charge - 12.5%",
};

//------ Cost Tracker Structure Mapping ------//
export const cost_tracker_structure = {
  0: "Fibre Duct",
  1: "Chamber",
  2: "Blockage",
};

export const cost_tracker_work_type = {
  0: "Traditional Dig",
  1: "Narrow Trench",
  2: "Directional Dig",
  3: "Remedial Civils",
  4: "Chamber Install",
  5: "Core Drill",
  6: "Traffic Management",
  7: "adHOC",
};
