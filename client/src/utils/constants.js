export const APP_VERSION = "v7.2.0";

export const MAIN_POLYGON_BOUNDARY = "VMK_Civils_Status_Boundary/FeatureServer";
export const BUILD_CHANGE_REQUEST = "VM_Build_Managment_V2/FeatureServer";
export const COST_TRACKER_ACTIVITY_LOG =
  "VMK_Cost_Tracker_Activity_Log/FeatureServer";

export const PAGE_SIZE = 10;
export const PAGE_SIZE_REPORTS = 10;

export const EXPIRATION_TIME_MS = 3600; //1000 old val

// for table tracker -fibre_ducts
export const GRID_TEMPLATE_COLUMNS =
  "0.05fr 0.2fr 0.3fr 0.2fr 0.2fr 0.2fr 0.2fr 0.2fr 0.2fr 0.2fr 0.2fr 0.4fr 0.05fr";

// for table tracker -chambers
export const GRID_TEMPLATE_COLUMNS_CHAMBER =
  "0.05fr 0.2fr 0.3fr 0.2fr 0.2fr 0.2fr 0.2fr 0.4fr 0.05fr";

// for table tracker -blockages
export const GRID_TEMPLATE_COLUMNS_BLOCKAGE = "0.05fr 0.2fr 0.3fr 0.4fr 0.07fr";

export const GRID_TEMPLATE_COLUMNS_BUILD = "0.05fr 0.2fr 0.3fr 0.4fr 0.1fr";

export const GRID_TEMPLATE_COLUMNS_CHILD = "0.1fr 0.4fr 0.5fr 0.3fr 0.3fr";

const ParentToChildOLTs = {
  OLT209: ["OLT210", "OLT211", "OLT212"],
  OLT052: ["OLT219", "OLT220", "OLT221"],
  OLT053: ["OLT228", "OLT227", "OLT229", "OLT244"],
  OLT058: ["OLT217"],
};

export const RedirectOLTNames = Object.entries(ParentToChildOLTs).reduce(
  (acc, [parent, children]) => {
    children.forEach((child) => {
      acc[child] = parent;
    });
    return acc;
  },
  {}
);

// for table tracker -fibre_ducts

export const VMK_CIVILS_MRL_UPDATE_URL =
  "https://10.1.1.9/fmeserver/apps/VMK-Civils-MRL-Updates";

export const VMK_SLD_UPDATE_URL = "https://10.1.1.9/fmeserver/apps/VMK-SLD";

const POWER_BI_CONTROLS =
  "&navContentPaneEnabled=false&filterPaneEnabled=false";

// Main Dashboard
export const PowerBI_MainDashboard_URL = `https://app.powerbi.com/reportEmbed?reportId=c19bc65d-c2cd-4cb4-9e2d-38f4f9bdc992&autoAuth=true&ctid=1f1990a3-dd51-44e9-afb3-5a83be0fdb85${POWER_BI_CONTROLS}`;

// PowerBI License Schedule
export const PowerBI_LicenseSchedule_URL = `https://app.powerbi.com/reportEmbed?reportId=7d229044-fe10-4239-86db-463be88d12ac&autoAuth=true&ctid=1f1990a3-dd51-44e9-afb3-5a83be0fdb85${POWER_BI_CONTROLS}`;

// PowerBI Civil Schedule Gantt Chart
export const PowerBI_CivilSchedule_URL = `https://app.powerbi.com/reportEmbed?reportId=386c9e67-a3ab-4f48-a98c-d8415e323d4f&autoAuth=true&ctid=1f1990a3-dd51-44e9-afb3-5a83be0fdb85${POWER_BI_CONTROLS}`;

// List of valid protected routes (adjust as per your routes)
export const VALID_ROUTES = [
  "/dashboard",
  "/civils",
  "/fibre_ducts/",
  "/blockages/",
  "/chambers/",
  "/license_report",
  "/civils_schedule",
  "/account",
  "/users",
  "/settings",
  "/cost_tracker",
  "/map",
  "/open_map",
  "/sld",
  "/build_change_request",
];
