import { createUrl, fetchData, handleAxiosError } from "../utils/helpers";
import { ENDPOINTS } from "./apiRequests_civil";

export const getCivilScheduleFilterData = async () => {
  try {
    // Get total count of all records
    const totalCountUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: "1=1",
      returnCountOnly: true,
      f: "json",
    });
    const totalCountVMKData = await fetchData(totalCountUrl);

    // Fetch distinct civils_crew and count of job_pack_id_number per crew
    const crewQueryUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where:
        "scheduled_start_date IS NOT NULL AND scheduled_finish_date IS NOT NULL AND job_pack_id_status NOT IN ('9', '17')",
      outFields: "civils_crew,job_pack_id_number",
      returnGeometry: false,
      f: "json",
    });
    const crewData = await fetchData(crewQueryUrl);

    // Fetch unique olt_number
    const oltQueryUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where:
        "olt_number IS NOT NULL AND scheduled_start_date IS NOT NULL AND scheduled_finish_date IS NOT NULL",
      outFields: "olt_number",
      returnDistinctValues: true,
      orderByFields: "olt_number ASC",
      f: "json",
    });
    const oltData = await fetchData(oltQueryUrl);

    if (
      !crewData ||
      !crewData.features ||
      !Array.isArray(crewData.features) ||
      !oltData ||
      !oltData.features ||
      !Array.isArray(oltData.features)
    ) {
      console.error("Invalid filter query response:", { crewData, oltData });
      return { crews: [], oltNumber: [], totalCountVMKData };
    }

    const crewMap = crewData.features.reduce((acc, feature) => {
      const crew = feature.attributes.civils_crew || "Unassigned";
      if (!acc[crew]) {
        acc[crew] = { civils_crew: crew, total_jobs: 0 };
      }
      acc[crew].total_jobs += 1;
      return acc;
    }, {});

    const crews = Object.values(crewMap);

    const oltNumber = oltData.features
      .map((feature) => feature.attributes.olt_number)
      .filter((name) => name);

    return { crews, oltNumber, totalCountVMKData };
  } catch (error) {
    console.error("Error fetching vmkData filter data:", error);
    handleAxiosError(error);
    return { crews: [], oltNumber: [], totalCountVMKData: { count: 0 } };
  }
};

export const getCivilScheduleData = async ({
  jobPackId = "",
  civilsCrew = "",
  oltNumber = "",
} = {}) => {
  try {
    // Build where clause
    let whereClause = "1=1";

    whereClause += ` AND scheduled_start_date IS NOT NULL AND scheduled_finish_date IS NOT NULL`;

    if (jobPackId) {
      whereClause += ` AND UPPER(job_pack_id_number) LIKE UPPER('%${jobPackId}%')`;
    }

    if (civilsCrew && civilsCrew !== "all") {
      if (civilsCrew === "Unassigned") {
        whereClause += ` AND (civils_crew IS NULL OR civils_crew = '')`;
      } else {
        whereClause += ` AND civils_crew = '${civilsCrew}'`;
      }
    }

    if (oltNumber && oltNumber !== "all") {
      whereClause += ` AND olt_number = '${oltNumber}'`;
    }

    // Get total count
    const totalCountUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: whereClause,
      returnCountOnly: true,
      f: "json",
    });
    const totalCountData = await fetchData(totalCountUrl);
    if (!totalCountData || typeof totalCountData.count !== "number") {
      console.error("Invalid total count response:", totalCountData);
      return { vmkDataObj: [], totalCount: 0 };
    }
    const totalCount = totalCountData.count;

    // Get feature data
    const queryUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: whereClause,
      outFields: "*",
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
      return { vmkDataObj: [], totalCount };
    }

    const vmkDataObj = queryData.features.map((feature) => ({
      ...feature.attributes,
      civils_crew: feature.attributes.civils_crew || "Unassigned", // Ensure Unassigned for null
    }));

    return { vmkDataObj, totalCount };
  } catch (error) {
    console.error("Error fetching vmkData data:", error);
    handleAxiosError(error);
    return { vmkDataObj: [], totalCount: 0 };
  }
};
