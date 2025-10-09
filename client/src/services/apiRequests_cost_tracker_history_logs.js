import config from "../config";
import { PAGE_SIZE_REPORTS } from "../utils/constants";
import { createUrl, fetchData, handleAxiosError } from "../utils/helpers";

const VMK_COST_TRACKER_HISTORY_LOG = `${config.AGOL_SERVICES_URL}/VMK_Cost_Tracker_Activity_Log/FeatureServer/0`;

const COST_TRACKER_EP = {
  query: `${VMK_COST_TRACKER_HISTORY_LOG}/query`,
};

// Endpoint for CostTracker Filtering Data
export const getCostTrackerHistoryFilterData = async () => {
  try {
    // Get total count of all records
    const totalCountUrl = await createUrl(COST_TRACKER_EP.query, {
      where: "1=1",
      returnCountOnly: true,
      f: "json",
    });

    const totalCountVMKData = await fetchData(totalCountUrl);

    // Fetch unique Civils_Crew
    const crewQueryUrl = await createUrl(COST_TRACKER_EP.query, {
      where: "Civils_Crew IS NOT NULL",
      outFields: "Civils_Crew",
      // returnDistinctValues: true,
      orderByFields: "Civils_Crew ASC",
      f: "json",
    });
    const crewData = await fetchData(crewQueryUrl);

    const crews = crewData.features
      .map((feature) => feature.attributes.Civils_Crew)
      .filter((crew) => crew);

    return {
      crews,
      totalCountVMKData,
    };
  } catch (error) {
    console.error("Error fetching cost tracker filter data:", error);
    handleAxiosError(error);
    return {
      crews: [],
      totalCountVMKData: [{ count: 0 }],
    };
  }
};

// Endpoint for CostTracker History Data
export const getCostTrackerHistoryData = async ({
  page = 1,
  limit = PAGE_SIZE_REPORTS,
  sortByField = "Job_Pack_ID",
  sortByDirection = "asc",
  jobPackId = "",
  civilsCrew = "",
} = {}) => {
  const offset = (page - 1) * limit;

  try {
    // Build where clause
    let whereClause = "1=1";
    if (jobPackId) {
      whereClause += ` AND Job_Pack_ID LIKE '%${jobPackId}%'`;
    }

    if (civilsCrew) {
      whereClause += ` AND Civils_Crew = '${civilsCrew}'`;
    }

    // Get total count
    const totalCountUrl = await createUrl(COST_TRACKER_EP.query, {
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
    const queryUrl = await createUrl(COST_TRACKER_EP.query, {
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
