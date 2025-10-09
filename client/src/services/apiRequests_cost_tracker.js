import axios from "axios";
import config from "../config";
import { PAGE_SIZE_REPORTS } from "../utils/constants";
import { createUrl, fetchData, handleAxiosError } from "../utils/helpers";

import { ensureAuthenticated, getToken } from "./arcgisAuth";

// endpoint with expiry token : https://services9.arcgis.com/wmCrRmttiU5vg4gd/ArcGIS/rest/services/VMK_Cost_tracker/FeatureServer/0/query?where=1%3D1&outFields=*&returnCountOnly=false&returnIdsOnly=false&returnGeometry=false&f=json&token=mzFcMRqhxzPAoRJavp2MJqPrUAaSRR5LesaMeeGx91RJ8M2uNs7hca9gUfLJ-ylXGrC9rTGPNq_SKYOjqjY4JlWCFbf4nB3HuFGwb-HIW2b86tlNOVLkiLBlamKBSDK0Zr878n7_BgTzjQy0KjWC08NneOM1RoqoeGCE9N2OZCE.
const VMK_COST_TRACKER_FeatureServer0 = `${config.AGOL_SERVICES_URL}/VMK_Cost_tracker/FeatureServer/0`;
const VMK_COST_TRACKER_HISTORY_LOG = `${config.AGOL_SERVICES_URL}/VMK_Cost_Tracker_Original_Data/FeatureServer/0`;

const COST_TRACKER_ENDPOINT = {
  query: `${VMK_COST_TRACKER_FeatureServer0}/query`,
  add: `${VMK_COST_TRACKER_FeatureServer0}/addFeatures`,
  delete: `${VMK_COST_TRACKER_FeatureServer0}/deleteFeatures`,
  update: `${VMK_COST_TRACKER_FeatureServer0}/updateFeatures`,
  history_query: `${VMK_COST_TRACKER_HISTORY_LOG}/query`,
};

// Getting commercial_status and contractor report for CostTracker Dashboard
export const getCostTrackerReport = async () => {
  try {
    // Fetch cost tracker data with fields needed for enrichCostTrackerData
    const queryUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: "1=1",
      outFields:
        "commercial_status,sor_code,Quantity_Summary,Recorded_Date,uplift_percentage,afp_value,contractor_value,contractor",
      returnGeometry: false,
      f: "json",
    });
    const queryData = await fetchData(queryUrl);

    if (
      !queryData ||
      !queryData.features ||
      !Array.isArray(queryData.features)
    ) {
      console.error("Invalid query response:", queryData);
      return {
        costTrackerDashboardReport: [],
      };
    }

    // Map features to the format expected by enrichCostTrackerData
    const costTrackerDashboardReport = queryData.features.map((feature) => ({
      commercial_status:
        feature.attributes.commercial_status !== null &&
        feature.attributes.commercial_status !== undefined
          ? feature.attributes.commercial_status
          : "No Commercial Status",
      contractor:
        feature.attributes.contractor !== null &&
        feature.attributes.contractor !== undefined
          ? feature.attributes.contractor
          : "No Contractor",
      sor_code: feature.attributes.sor_code || "",
      Quantity_Summary: feature.attributes.Quantity_Summary || 0,
      Recorded_Date: feature.attributes.Recorded_Date
        ? new Date(feature.attributes.Recorded_Date).toISOString()
        : null,
      uplift_percentage: feature.attributes.uplift_percentage || 0,
      afp_value: feature.attributes.afp_value || 0,
      contractor_value: feature.attributes.contractor_value || 0,
    }));

    return {
      costTrackerDashboardReport,
    };
  } catch (error) {
    console.error("Error fetching Cost Tracker Report:", error);
    handleAxiosError(error);
    return {
      costTrackerDashboardReport: [],
    };
  }
};

// Endpoint for CostTracker Filtering Data
export const getCostTrackerFilterData = async () => {
  try {
    // Get total count of all records
    const totalCountUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: "1=1",
      returnCountOnly: true,
      f: "json",
    });

    const totalCountVMKData = await fetchData(totalCountUrl);

    // Fetch unique Civils_Crew
    const crewQueryUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: "Civils_Crew IS NOT NULL",
      outFields: "Civils_Crew",
      // returnDistinctValues: true,
      orderByFields: "Civils_Crew ASC",
      f: "json",
    });
    const crewData = await fetchData(crewQueryUrl);

    // Fetch unique OLT_Name
    const oltQueryUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: "OLT_Name IS NOT NULL",
      outFields: "OLT_Name",
      returnDistinctValues: true,
      orderByFields: "OLT_Name ASC",
      f: "json",
    });
    const oltData = await fetchData(oltQueryUrl);

    // Fetch unique commercial_status
    const commercialStatusQueryUrl = await createUrl(
      COST_TRACKER_ENDPOINT.query,
      {
        where: "commercial_status IS NOT NULL",
        outFields: "commercial_status",
        orderByFields: "commercial_status ASC",
        f: "json",
      }
    );
    const commercialStatusData = await fetchData(commercialStatusQueryUrl);

    // Fetch unique Job_Pack_Status
    const jobStatusQueryUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: "Job_Pack_Status IS NOT NULL",
      outFields: "Job_Pack_Status",
      // returnDistinctValues: true,
      orderByFields: "Job_Pack_Status ASC",
      f: "json",
    });
    const jobStatusData = await fetchData(jobStatusQueryUrl);

    const crews = crewData.features
      .map((feature) => feature.attributes.Civils_Crew)
      .filter((crew) => crew);

    const oltNames = oltData.features
      .map((feature) => feature.attributes.OLT_Name)
      .filter((name) => name);

    const commercialStatus = commercialStatusData.features
      .map((feature) => feature.attributes.commercial_status)
      .filter((status) => status !== null && status !== undefined);

    const jobStatuses = jobStatusData.features
      .map((feature) => feature.attributes.Job_Pack_Status)
      .filter((job_status) => job_status);

    return {
      crews,
      oltNames,
      commercialStatus,
      jobStatuses,
      totalCountVMKData,
    };
  } catch (error) {
    console.error("Error fetching cost tracker filter data:", error);
    handleAxiosError(error);
    return {
      crews: [],
      oltNames: [],
      commercialStatus: [],
      jobStatuses: [],
      totalCountVMKData: [{ count: 0 }],
    };
  }
};

// Endpoint for CostTracker Data
export const getCostTrackerData = async ({
  page = 1,
  limit = PAGE_SIZE_REPORTS,
  sortByField = "Job_Pack_ID",
  sortByDirection = "asc",
  jobPackId = "",
  licenseNumber = "",
  civilsCrew = "",
  jobPackStatus = "",
  oltName = "",
  commercialStatus = "",
  GlobalID = "", // use for the survey form to view the cost_tracker table
} = {}) => {
  const offset = (page - 1) * limit;

  try {
    // Build where clause
    let whereClause = "1=1";
    if (jobPackId) {
      whereClause += ` AND Job_Pack_ID LIKE '%${jobPackId}%'`;
    }
    if (licenseNumber) {
      whereClause += ` AND License_Number LIKE '%${licenseNumber}%'`;
    }

    if (civilsCrew) {
      whereClause += ` AND Civils_Crew = '${civilsCrew}'`;
    }

    if (oltName) {
      whereClause += ` AND OLT_Name = '${oltName}'`;
    }

    if (commercialStatus) {
      whereClause += ` AND commercial_status = '${commercialStatus}'`;
    }

    if (jobPackStatus) {
      whereClause += ` AND Job_Pack_Status = '${jobPackStatus}'`;
    }
    if (GlobalID) {
      whereClause += ` AND form_globalid = '${GlobalID}'`;
    }

    // Get total count
    const totalCountUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: whereClause,
      returnCountOnly: true,
      f: "json",
    });
    const totalCountData = await fetchData(totalCountUrl);
    if (!totalCountData || typeof totalCountData.count !== "number") {
      console.error("Invalid total count response:", totalCountData);
      return { costTrackerObjects: [], totalCount: 0 };
    }
    const totalCount = totalCountData.count;

    // Get feature data
    const queryUrl = await createUrl(COST_TRACKER_ENDPOINT.query, {
      where: whereClause,
      outFields: "*",
      orderByFields: `${sortByField} ${sortByDirection}`,
      resultRecordCount: limit,
      resultOffset: offset,
      returnGeometry: false,
      f: "json",
    });
    const queryData = await fetchData(queryUrl);

    if (
      !queryData ||
      !queryData.features ||
      !Array.isArray(queryData.features)
    ) {
      console.error("Invalid query response:", queryData);
      return { costTrackerObjects: [], totalCount };
    }

    const costTrackerObjects = queryData.features.map((feature) => ({
      ...feature.attributes,
      CreationDate: feature.attributes.CreationDate
        ? new Date(feature.attributes.CreationDate).toISOString()
        : null,
      Recorded_Date: feature.attributes.Recorded_Date
        ? new Date(feature.attributes.Recorded_Date).toISOString()
        : null,
    }));

    return { costTrackerObjects, totalCount };
  } catch (error) {
    console.error("Error fetching cost tracker data:", error);
    handleAxiosError(error);
    return { costTrackerObjects: [], totalCount: 0 };
  }
};

// Create new Cost Tracker https://services9.arcgis.com/wmCrRmttiU5vg4gd/ArcGIS/rest/services/VMK_Cost_tracker/FeatureServer/0/AddFeatures
export const createCostTracker = async (attributes) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "createCostTracker"))) return;

  try {
    const response = await axios.post(
      `${COST_TRACKER_ENDPOINT.add}`,
      new URLSearchParams({
        f: "json",
        features: JSON.stringify([{ attributes }]),
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    if (
      response.data.addResults &&
      response.data.addResults.length > 0 &&
      response.data.addResults[0].success
    ) {
      return {
        success: true,
        objectId: response.data.addResults[0].objectId,
        globalId: response.data.addResults[0].globalId,
        data: response.data,
      };
    } else {
      const error = response.data.addResults?.[0]?.error || {
        description: "Unknown error occurred",
      };
      throw new Error(`Failed to add feature: ${error.description}`);
    }
  } catch (error) {
    handleAxiosError(error);
    return { success: false, error: error.message };
  }
};

// Update a Cost Tracker Record https://services9.arcgis.com/wmCrRmttiU5vg4gd/ArcGIS/rest/services/VMK_Cost_tracker/FeatureServer/0/updateFeatures
export const updateCostTracker = async ({ id, updates }) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "updateCostTracker"))) {
    throw new Error("Authentication failed");
  }

  try {
    const response = await axios.post(
      `${COST_TRACKER_ENDPOINT.update}`,
      new URLSearchParams({
        f: "json",
        features: JSON.stringify([
          {
            attributes: {
              OBJECTID: id,
              ...updates,
            },
          },
        ]),
        token,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    if (
      response.data.updateResults &&
      response.data.updateResults.length > 0 &&
      response.data.updateResults[0].success
    ) {
      return response.data;
    } else {
      const error = response.data.updateResults?.[0]?.error || {
        description: "Unknown error occurred",
      };
      throw new Error(`Failed to update feature: ${error.description}`);
    }
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// Delete Cost Tracker
export const deleteCostTracker = async (ids) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "deleteCostTracker"))) return;

  // Handle single or multiple IDs
  const idList = Array.isArray(ids) ? ids : [ids];
  const objectIds = idList.join(",");

  try {
    const response = await axios.post(
      `${COST_TRACKER_ENDPOINT.delete}`,
      new URLSearchParams({
        f: "json",
        objectIds,
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    if (
      response.data.deleteResults &&
      response.data.deleteResults.length > 0 &&
      response.data.deleteResults.every((result) => result.success)
    ) {
      return {
        success: true,
        objectIds: response.data.deleteResults.map((result) => result.objectId),
      };
    } else {
      const error = response.data.deleteResults?.find(
        (result) => !result.success
      )?.error || { description: "Unknown error occurred" };
      throw new Error(`Failed to delete feature(s): ${error.description}`);
    }
  } catch (error) {
    handleAxiosError(error);
    return { success: false, error: error.message };
  }
};
