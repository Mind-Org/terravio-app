import {
  createUrl,
  createUrlForGlobalIds,
  fetchData,
  fetchDataForGlobalids,
  handleAxiosError,
} from "../utils/helpers";
import { PAGE_SIZE } from "../utils/constants";
import { getToken } from "./arcgisAuth"; // Import async getToken
import config from "../config";

export const AGOL_BASE_URL = config.AGOL_BASE_URL;

// Endpoints for main civil Polygon Parent Layer including children layers and attachments
export const ENDPOINTS = {
  PARENT_LAYER: `${AGOL_BASE_URL}/0/query`,
  ATTACHMENT: `${AGOL_BASE_URL}/0/queryAttachments`,
  CHILD_LAYER_1: `${AGOL_BASE_URL}/1/query`,
  CHILD_1_ATTACHMENT: `${AGOL_BASE_URL}/1/queryAttachments`,
  CHILD_LAYER_2: `${AGOL_BASE_URL}/2/query`,
  CHILD_2_ATTACHMENT: `${AGOL_BASE_URL}/2/queryAttachments`,
  CHILD_HIDDEN_LAYER_3: `${AGOL_BASE_URL}/3/query`,
};

// Merge attachments into parent objects (fetch token dynamically)
const mergeAttachments = async (polygonObjects, attachments) => {
  const token = await getToken();
  if (!token) {
    console.warn("No valid token for attachments, skipping...");
    return polygonObjects; // Return unchanged if no token
  }
  return polygonObjects.map((obj) => {
    const attachmentGroup = attachments.find(
      (group) => group.parentObjectId === obj.OBJECTID
    );
    return {
      ...obj,
      attachmentInfos: attachmentGroup
        ? attachmentGroup.attachmentInfos.map((attachment) => ({
            ...attachment,
            url: `${attachment.url}?token=${token}`,
          }))
        : [],
    };
  });
};

// Helper function to fetch child data with attachments (sign_off and quality_check)
const fetchAndMergeChildDataWithAttachments = async (
  polygonObjects,
  childUrl,
  childKey,
  attachmentBaseUrl,
  attachmentKey
) => {
  const token = await getToken();
  if (!token) {
    console.warn("No valid token for child data, skipping...");
    return polygonObjects;
  }

  const childData = await fetchDataForGlobalids(childUrl);
  const childFeatures = childData.features || [];

  const globalIds = childFeatures.map((feature) => feature.attributes.GlobalID);
  if (globalIds.length === 0) return polygonObjects;

  const childAttachmentUrl = await createUrlForGlobalIds(
    attachmentBaseUrl,
    {
      f: "json",
      globalIds: globalIds.join(","),
      returnUrl: true,
    },
    true
  );

  const attachmentData = await fetchDataForGlobalids(childAttachmentUrl);
  const attachments = attachmentData.attachmentGroups || [];

  return polygonObjects.map((parent) => {
    // Normalize Polygon GlobalID for comparison with Uppercase and with curly bracket parent_global_id encoded from mobile.
    // e.g: 97df9cd5-7e90-4ad4-83be-c45cf1a39a63 === {97DF9CD5-7E90-4AD4-83BE-C45CF1A39A63}
    const normalizedParentGlobalId = parent.GlobalID.toLowerCase();
    const formattedParentGlobalId = `{${parent.GlobalID.toUpperCase()}}`;

    const childFeaturesForParent = childFeatures
      .filter((feature) => {
        //feature.attributes.parent_global_id === parent.GlobalID
        const childParentGlobalId = feature.attributes.parent_global_id;

        // handle both possible formats of child parent_global_id
        return (
          childParentGlobalId.toLowerCase() === normalizedParentGlobalId ||
          childParentGlobalId === formattedParentGlobalId
        );
      })
      .map((feature) => {
        const childAttachments = attachments.find(
          (group) => group.parentGlobalId === feature.attributes.GlobalID
        );
        return {
          ...feature.attributes,
          [attachmentKey]: childAttachments
            ? childAttachments.attachmentInfos.map((attachment) => ({
                ...attachment,
                url: attachment.url ? `${attachment.url}?token=${token}` : null,
              }))
            : [],
        };
      });

    return {
      ...parent,
      [childKey]: childFeaturesForParent,
    };
  });
};

// Helper function to fetch child data without attachments (vmk_web_app_hid_layer)
const fetchAndMergeChildData = async (polygonObjects, childUrl, childKey) => {
  const childData = await fetchData(childUrl);
  const childFeatures = childData.features || [];

  return polygonObjects.map((parent) => {
    const childFeaturesForParent = childFeatures
      .filter(
        (feature) => feature.attributes.parent_global_id === parent.GlobalID
      )
      .map((feature) => ({
        ...feature.attributes,
      }));

    return {
      ...parent,
      [childKey]: childFeaturesForParent,
    };
  });
};

// Main function to fetch parent data and merge child data
export const getPolygonReqData = async ({
  job_pack_id = "",
  sortByField = "CreationDate",
  sortByDirection = "desc",
  page = 1,
  civilsStatusFilter = "all",
  oltNameFilter = "all",
  supervisorFilter = "all",
  civils_crewFilter = "all",
  globalIDFilter = null,
  limit = PAGE_SIZE,
} = {}) => {
  const offset = (page - 1) * limit;

  try {
    // Step 1: Fetch child records based on supervisor and crew filter
    const child3Filters = [];
    if (supervisorFilter && supervisorFilter !== "all") {
      // Escape single quotes in supervisor name for SQL
      const escapedSupervisorFilter = supervisorFilter.replace(/'/g, "''");
      child3Filters.push(`supervisor = '${escapedSupervisorFilter}'`);
    }

    if (civils_crewFilter && civils_crewFilter !== "all") {
      // Escape single quotes in civils_crew for SQL
      const escapedCivilsCrewFilter = civils_crewFilter.replace(/'/g, "''");
      child3Filters.push(`civils_crew = '${escapedCivilsCrewFilter}'`);
    }

    const child3WhereClause =
      child3Filters.length > 0 ? child3Filters.join(" AND ") : "1=1";

    const child3Url = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: child3WhereClause,
      outFields: "parent_global_id",
      returnCountOnly: false,
      returnIdsOnly: false,
      f: "json",
      // resultRecordCount: 35,
    });

    const child3Data = await fetchData(child3Url);
    const child3Features = child3Data.features || [];

    // Step 2: Build parent filter based on child records
    const parentFilters = [];
    if (job_pack_id) parentFilters.push(`job_pack_id LIKE '%${job_pack_id}%'`);
    if (civilsStatusFilter && civilsStatusFilter !== "all") {
      const isNumeric = !isNaN(civilsStatusFilter);
      parentFilters.push(
        isNumeric
          ? `civils_status=${civilsStatusFilter}`
          : `civils_status='${civilsStatusFilter}'`
      );
    }
    if (oltNameFilter && oltNameFilter !== "all") {
      parentFilters.push(`olt_name='${oltNameFilter}'`);
    }

    if (
      globalIDFilter &&
      Array.isArray(globalIDFilter) &&
      globalIDFilter.length > 0
    ) {
      // Handle multiple GlobalIDs with IN clause
      const escapedGlobalIDs = globalIDFilter
        .map((id) => `'${id.replace(/'/g, "''")}'`)
        .join(",");
      parentFilters.push(`GlobalID IN (${escapedGlobalIDs})`);
    } else if (globalIDFilter && !Array.isArray(globalIDFilter)) {
      // Handle single GlobalID for backward compatibility
      const escapedGlobalIDFilter = globalIDFilter.replace(/'/g, "''");
      parentFilters.push(`GlobalID='${escapedGlobalIDFilter}'`);
    }

    // Supervisor Filters
    let usePostForParent = false;
    let parentGlobalIds = "";
    if (
      (supervisorFilter !== "all" || civils_crewFilter !== "all") &&
      child3Features.length > 0
    ) {
      // Remove duplicates and create GlobalID string
      parentGlobalIds = [
        ...new Set(
          child3Features.map((f) => `'${f.attributes.parent_global_id}'`)
        ),
      ].join(",");
      // Use POST if there are many GlobalIDs (e.g., >50 or string length >1000 characters)
      usePostForParent =
        child3Features.length > 50 || parentGlobalIds.length > 1000;

      parentFilters.push(`GlobalID IN (${parentGlobalIds})`);
    }

    const parentWhereClause =
      parentFilters.length > 0 ? parentFilters.join(" AND ") : "1=1";

    // Step 3: Fetch total count of matching parent records
    const totalCountUrl = await createUrlForGlobalIds(
      ENDPOINTS.PARENT_LAYER,
      {
        where: parentWhereClause,
        returnCountOnly: true,
        f: "json",
      },
      usePostForParent // Use POST if needed
    );
    const totalCountData = await fetchDataForGlobalids(totalCountUrl);
    const totalPolygonCount = totalCountData.count || 0;

    // Step 4: Fetch paginated parent records
    const parentUrl = await createUrlForGlobalIds(
      ENDPOINTS.PARENT_LAYER,
      {
        where: parentWhereClause,
        outFields: "*",
        returnCountOnly: false,
        returnIdsOnly: false,
        f: "json",
        orderByFields: sortByField
          ? `${sortByField} ${sortByDirection}`
          : undefined,
        resultRecordCount: limit,
        resultOffset: offset,
      },
      usePostForParent // Use POST if needed
    );

    const parentData = await fetchDataForGlobalids(parentUrl);
    if (
      !parentData ||
      !parentData.features ||
      !Array.isArray(parentData.features)
    ) {
      return { polygonObjects: [], totalPolygonCount };
    }

    let polygonObjects =
      parentData.features.map((feature) => feature.attributes) || [];
    if (polygonObjects.length === 0) {
      return { polygonObjects: [], totalPolygonCount };
    }

    // Step 5: Merge attachments and child data
    const objectIds = polygonObjects.map((obj) => obj.OBJECTID).join(",");
    const parentAttachmentUrl = await createUrlForGlobalIds(
      ENDPOINTS.ATTACHMENT,
      {
        f: "json",
        objectIds,
        returnUrl: true,
      },
      true // Always use POST for attachments
    );

    const attachmentData = await fetchDataForGlobalids(parentAttachmentUrl);
    const attachments = attachmentData.attachmentGroups || [];
    let mergedPolygonObjects = await mergeAttachments(
      polygonObjects,
      attachments
    );

    const child1Url = await createUrl(ENDPOINTS.CHILD_LAYER_1, {
      where: "1=1",
      outFields: "*",
      f: "json",
    });
    mergedPolygonObjects = await fetchAndMergeChildDataWithAttachments(
      mergedPolygonObjects,
      child1Url,
      "sign_off",
      ENDPOINTS.CHILD_1_ATTACHMENT,
      "sign_off_attachments"
    );

    const child2Url = await createUrl(ENDPOINTS.CHILD_LAYER_2, {
      where: "1=1",
      outFields: "*",
      f: "json",
    });
    mergedPolygonObjects = await fetchAndMergeChildDataWithAttachments(
      mergedPolygonObjects,
      child2Url,
      "quality_check",
      ENDPOINTS.CHILD_2_ATTACHMENT,
      "qc_attachments"
    );

    // Fetch child3 data again with all fields for merging (no pagination limit here)
    const child3FullUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: child3WhereClause,
      outFields: "*",
      f: "json",
    });
    const finalPolygonObjects = await fetchAndMergeChildData(
      mergedPolygonObjects,
      child3FullUrl,
      "vmk_web_app_hid_layer"
    );

    return { polygonObjects: finalPolygonObjects, totalPolygonCount };
  } catch (error) {
    handleAxiosError(error);
    return { polygonObjects: [], totalPolygonCount: 0 };
  }
};

// Get all polygon objects without limit
export const getAllPolygonObjects = async () => {
  const whereClause = "1=1";
  const url = await createUrl(ENDPOINTS.PARENT_LAYER, {
    where: whereClause,
    outFields: "*",
    returnCountOnly: false,
    returnIdsOnly: false,
    f: "json",
  });

  try {
    const response = await fetchData(url);
    if (!response || !response.features || !Array.isArray(response.features)) {
      return [];
    }
    return response.features.map((feature) => feature.attributes);
  } catch (error) {
    handleAxiosError(error);
    return [];
  }
};

// Generic function to fetch unique field values and their counts
export const fetchUniqueFieldCounts = async (fieldName) => {
  const whereClause = "1=1";
  const url = await createUrl(ENDPOINTS.PARENT_LAYER, {
    where: whereClause,
    outFields: fieldName,
    returnCountOnly: false,
    returnIdsOnly: false,
    f: "json",
  });

  try {
    const response = await fetchData(url);
    if (!response || !response.features || !Array.isArray(response.features)) {
      return {};
    }
    return response.features.reduce((acc, feature) => {
      const fieldValue = feature.attributes[fieldName];
      if (fieldValue) {
        acc[fieldValue] = (acc[fieldValue] || 0) + 1;
      }
      return acc;
    }, {});
  } catch (error) {
    handleAxiosError(error);
    return {};
  }
};

export const getUniqueOLTNames = async () =>
  await fetchUniqueFieldCounts("olt_name");
export const getUniqueCivilsStatus = async () =>
  await fetchUniqueFieldCounts("civils_status");

/**************** ferching vmk_web_app web app table /3 ****************/

// Add to existing API file (e.g., apiRequests.js)

// Fetch VMK Web App Hidden Layer data (FeatureServer/3/query)
export const getVMKWebAppData = async () => {
  try {
    const vmkWebAppUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: "1=1",
      outFields: "*",
      returnGeometry: false,
      returnCountOnly: false,
      returnIdsOnly: false,
      f: "json",
    });

    const vmkWebAppData = await fetchData(vmkWebAppUrl);

    if (!vmkWebAppData?.features || !Array.isArray(vmkWebAppData.features)) {
      return [];
    }

    return vmkWebAppData.features.map((feature) => feature.attributes);
  } catch (error) {
    handleAxiosError(error);
    return [];
  }
};

// Add this new function to get unique supervisors
export const getUniqueSupervisors = async () => {
  const url = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
    where: "1=1",
    outFields: "supervisor",
    returnCountOnly: false,
    returnIdsOnly: false,
    f: "json",
  });

  try {
    const response = await fetchData(url);
    if (!response || !response.features || !Array.isArray(response.features)) {
      return {};
    }
    return response.features.reduce((acc, feature) => {
      const supervisor = feature.attributes.supervisor;
      if (supervisor) {
        acc[supervisor] = (acc[supervisor] || 0) + 1;
      }
      return acc;
    }, {});
  } catch (error) {
    handleAxiosError(error);
    return {};
  }
};

// Add this new function to get unique civils_crew
export const getUniqueCrews = async () => {
  const url = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
    where: "1=1",
    outFields: "civils_crew",
    returnCountOnly: false,
    returnIdsOnly: false,
    f: "json",
  });

  try {
    const response = await fetchData(url);
    if (!response || !response.features || !Array.isArray(response.features)) {
      return {};
    }
    return response.features.reduce((acc, feature) => {
      const civils_crew = feature.attributes.civils_crew;
      if (civils_crew) {
        acc[civils_crew] = (acc[civils_crew] || 0) + 1;
      }
      return acc;
    }, {});
  } catch (error) {
    handleAxiosError(error);
    return {};
  }
};
