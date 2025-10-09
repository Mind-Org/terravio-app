import config, { ENDPOINT_FEATURE_TYPE_CONFIG } from "../config";
import {
  createUrl,
  fetchData,
  fetchDomainMap,
  getEndpoint_RedirectOLTNames,
  removeWhiteSpace,
} from "../utils/helpers";
import { getAllPolygonObjects } from "./apiRequests_civil";
import { ensureAuthenticated, getToken } from "./arcgisAuth";

// Fetch layer metadata including domains
// example : https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_Fibre_Duct_Survey123_form/FeatureServer/0?where=1=1&outFields=*&returnCountOnly=false&returnIdsOnly=false&f=json&token=mzFcMRqhxzPAoRJavp2MJqPrUAaSRR5LesaMeeGx91RJ8M2uNs7hca9gUfLJ-ylXPiUYoI3IIuU3z9utxEvVAkOPayFV-ts8sgUwbGyyFPD3MQ6EGm_DAqCGhdwXM7CovrOOwGCIqTNItBIOj6DNZWgOOWzOQxvT4UQ0kZgy1sA.
export const fetchLayerMetadataSurveyForm = async (
  featureType,
  endpointType = "default"
) => {
  if (!ENDPOINT_FEATURE_TYPE_CONFIG[featureType]) {
    throw new Error(`Unsupported feature type: ${featureType}`);
  }

  let endpoint;
  if (featureType === "blockages") {
    if (endpointType === "raised") {
      endpoint = ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint_raised;
    } else if (endpointType === "completion") {
      endpoint =
        ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint_completion;
    } else {
      endpoint = ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint_raised; // Default
    }
  } else {
    endpoint = ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint;
  }

  if (!endpoint) {
    throw new Error(`No valid endpoint found for feature type: ${featureType}`);
  }

  const baseEndpoint = endpoint.replace("/query", "");

  const domainMap = await fetchDomainMap(baseEndpoint);

  return domainMap; // Map of fieldName -> CodedValueDomain
};

// Generic function to fetch child features (fibre_ducts, chambers and blockages)
export const fetchChildFeatures = async (
  featureType,
  parentGlobalId,
  endpointType = "default"
) => {
  if (!ENDPOINT_FEATURE_TYPE_CONFIG[featureType])
    throw new Error(`Unsupported feature type: ${featureType}`);

  // Normalize parentGlobalId (convert to lowercase for flexibility)
  const normalizedParentGlobalId = parentGlobalId.toLowerCase();
  const formattedParentGlobalId = `{${parentGlobalId.toUpperCase()}}`;

  // Use the correct parent ID field based on feature type
  const parentIdField = ENDPOINT_FEATURE_TYPE_CONFIG[featureType].parentIdField;
  const whereClause = `(LOWER(${parentIdField}) = '${normalizedParentGlobalId}' OR ${parentIdField} = '${formattedParentGlobalId}')`;

  let endpoint;
  if (featureType === "blockages") {
    if (endpointType === "raised") {
      endpoint = ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint_raised;
    } else if (endpointType === "completion") {
      endpoint =
        ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint_completion;
    }
  } else {
    endpoint = ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint;
  }

  const url = createUrl(endpoint, {
    where: whereClause,
    outFields: "*",
    returnCountOnly: false,
    returnIdsOnly: false,
    returnGeometry: false,
    f: "json",
  });

  const data = await fetchData(
    url,
    `Error fetching child features for ${parentGlobalId}:`
  );

  return data?.features || [];
};

// Generic function to fetch data from a specific feature type
export const fetchDataFromEndpoint = async (
  featureType,
  oltName,
  jobPackId,
  additionalParams = {}
) => {
  if (!ENDPOINT_FEATURE_TYPE_CONFIG[featureType])
    throw new Error(`Unsupported feature type: ${featureType}`);
  // redirecting the olt names without endpoints.
  const endpointOltName = getEndpoint_RedirectOLTNames(oltName);

  // Build the where clause based on feature type requirements
  let whereClause = `job_pack_id='${jobPackId}'`;

  // Add status filter if required by the feature type
  if (ENDPOINT_FEATURE_TYPE_CONFIG[featureType].requiresStatusFilter) {
    whereClause += ` AND status IN (2,5)`; // 2=Proposed and 5=Existing(Built)
  }

  // Common filter for all feature types
  whereClause += ` AND (ent_status=0 OR ent_status IS NULL OR ent_status<>1)`;

  // Await the serviceUrlPattern to get the URL
  const baseUrl = await ENDPOINT_FEATURE_TYPE_CONFIG[
    featureType
  ].serviceUrlPattern(endpointOltName);

  const url = await createUrl(baseUrl, {
    where: whereClause,
    outFields: "*",
    returnCountOnly: false,
    returnIdsOnly: false,
    returnGeometry: false,
    f: "json",
    ...additionalParams,
  });
  const data = await fetchData(url, `Error fetching data for ${oltName}:`);

  return data?.features || [];
};

// Generic function to fetch attachments
const fetchAttachments = async (
  featureType,
  globalIds,
  endpointType = "default"
) => {
  if (!ENDPOINT_FEATURE_TYPE_CONFIG[featureType])
    throw new Error(`Unsupported feature type: ${featureType}`);

  // Determine which endpoint to use based on feature type and endpointType
  let endpoint;
  if (featureType === "blockages") {
    if (endpointType === "raised") {
      endpoint =
        ENDPOINT_FEATURE_TYPE_CONFIG[featureType]
          .childEndpoint_raised_Attachment;
    } else if (endpointType === "completion") {
      endpoint =
        ENDPOINT_FEATURE_TYPE_CONFIG[featureType]
          .childEndpoint_completion_Attachment;
    }
  } else {
    endpoint =
      ENDPOINT_FEATURE_TYPE_CONFIG[featureType].childEndpoint_Attachment;
  }

  const url = await createUrl(endpoint, {
    f: "json",
    globalIds: globalIds.join(","),
    returnUrl: true,
  });

  const data = await fetchData(url, `Error fetching attachments:`);
  return data?.attachmentGroups || [];
};

// Generic function to fetch and process features
export const fetchFeatures = async (featureType, oltName, jobPackId) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "fetchFeatures"))) return;

  const features = await fetchDataFromEndpoint(featureType, oltName, jobPackId);

  // Fetch all child features and attachments in parallel
  await Promise.all(
    features.map(async (feature) => {
      const parentGlobalId = feature.attributes.GlobalID;

      if (featureType === "blockages") {
        const [childFeaturesRaised, childFeaturesCompletion] =
          await Promise.all([
            fetchChildFeatures(featureType, parentGlobalId, "raised"),
            fetchChildFeatures(featureType, parentGlobalId, "completion"),
          ]);

        const childGlobalIdsRaised = childFeaturesRaised.map(
          (child) => child.attributes.GlobalID
        );
        const childGlobalIdsCompletion = childFeaturesCompletion.map(
          (child) => child.attributes.GlobalID
        );

        const [attachmentGroupsRaised, attachmentGroupsCompletion] =
          await Promise.all([
            fetchAttachments(featureType, childGlobalIdsRaised, "raised"),
            fetchAttachments(
              featureType,
              childGlobalIdsCompletion,
              "completion"
            ),
          ]);

        // Process attachments in one go
        childFeaturesRaised.forEach((child) => {
          const attachmentGroup = attachmentGroupsRaised.find(
            (group) => group.parentGlobalId === child.attributes.GlobalID
          );
          child.attributes.attachmentInfos = attachmentGroup
            ? attachmentGroup.attachmentInfos.map((attachment) => ({
                ...attachment,
                url: `${attachment.url}?token=${token}`,
              }))
            : [];
        });

        childFeaturesCompletion.forEach((child) => {
          const attachmentGroup = attachmentGroupsCompletion.find(
            (group) => group.parentGlobalId === child.attributes.GlobalID
          );
          child.attributes.attachmentInfos = attachmentGroup
            ? attachmentGroup.attachmentInfos.map((attachment) => ({
                ...attachment,
                url: `${attachment.url}?token=${token}`,
              }))
            : [];
        });

        feature.attributes.sub_child_features_raised = childFeaturesRaised.map(
          (child) => child.attributes
        );
        feature.attributes.sub_child_features_completion =
          childFeaturesCompletion.map((child) => child.attributes);
      } else {
        // **Reintroduce handling for non-blockage feature types**
        const childFeatures = await fetchChildFeatures(
          featureType,
          parentGlobalId
        );
        const childGlobalIds = childFeatures.map(
          (child) => child.attributes.GlobalID
        );
        const attachmentGroups = await fetchAttachments(
          featureType,
          childGlobalIds
        );

        childFeatures.forEach((child) => {
          const attachmentGroup = attachmentGroups.find(
            (group) => group.parentGlobalId === child.attributes.GlobalID
          );
          child.attributes.attachmentInfos = attachmentGroup
            ? attachmentGroup.attachmentInfos.map((attachment) => ({
                ...attachment,
                url: `${attachment.url}?token=${token}`,
              }))
            : [];
        });

        feature.attributes.sub_child_features = childFeatures.map(
          (child) => child.attributes
        );
      }
    })
  );

  return features;
};

// Function to fetch data for all unique olt_names and job_pack_ids relationship to Civils_Status_Boundary
export const fetchAllFeatures = async (featureType, jobPackId) => {
  const groupedFeatures = {};
  const parentObjects = await getAllPolygonObjects(); // Fetch dynamically

  const formattedJobPack = removeWhiteSpace(jobPackId); // 14/07/2025 dev-kean remove white space

  if (!Array.isArray(parentObjects) || !parentObjects.length) {
    console.warn(
      "No valid parent objects available or not an array:",
      parentObjects
    );
    return groupedFeatures;
  }

  const seenGlobalIds = new Set(); // Track seen GlobalIDs to avoid duplicates

  for (const parentObject of parentObjects) {
    const oltName = parentObject.olt_name;
    const parentJobPackId = parentObject.job_pack_id;

    if (oltName && parentJobPackId === formattedJobPack) {
      const features = await fetchFeatures(
        featureType,
        oltName,
        parentJobPackId
      );
      if (!groupedFeatures[oltName]) {
        groupedFeatures[oltName] = [];
      }

      // add features with unseen GlobalIDs to the groupedFeatures
      features.forEach((feature) => {
        const globalId = feature.attributes.GlobalID;
        if (!seenGlobalIds.has(globalId)) {
          seenGlobalIds.add(globalId);
          groupedFeatures[oltName].push(feature);
        }
      });
    }
  }
  // log to check if there is feature related
  // console.log(
  //   "apiRequests_features_fetch- groupedFeatures",
  //   groupedFeatures,
  //   featureType
  // );
  return groupedFeatures;
};

//--------------------------------------------------------------------------------------------------

// Generic function to fetch civil status
export const fetchCivilStatus = async (
  featureType,
  oltName,
  jobPackId,
  additionalParams = {}
) => {
  return fetchDataFromEndpoint(featureType, oltName, jobPackId, {
    outFields: "GlobalID,civils_status,job_pack_id",
    ...additionalParams, // Pass through additionalWhere if provided
  });
};

// used for ProgressBar SummaryChildOverview to check the CivilsStatus count per features
export const fetchAllCivilStatus = async (featureType) => {
  const civilStatusCountsByJobPack = {};
  const parentObjects = await getAllPolygonObjects();

  if (!Array.isArray(parentObjects) || parentObjects.length === 0) {
    console.warn("No valid parent objects available:", parentObjects);
    return { civilStatusCountsByJobPack };
  }

  const seenGlobalIds = new Set();

  const fetchPromises = parentObjects
    .filter((obj) => obj.job_pack_id && obj.olt_name)
    .map(async (parentObject) => {
      const { job_pack_id: jobPackId, olt_name: oltName } = parentObject;
      // Fetch only features with a non-null civils_status
      const features = await fetchCivilStatus(featureType, oltName, jobPackId, {
        additionalWhere: "civils_status IS NOT NULL", // Add filter for non-null civils_status
      });

      if (!civilStatusCountsByJobPack[jobPackId]) {
        civilStatusCountsByJobPack[jobPackId] = {};
      }

      features.forEach(({ attributes }) => {
        const globalId = attributes.GlobalID;
        const status = attributes?.civils_status;

        if (status !== undefined && !seenGlobalIds.has(globalId)) {
          seenGlobalIds.add(globalId);
          civilStatusCountsByJobPack[jobPackId][status] =
            (civilStatusCountsByJobPack[jobPackId][status] || 0) + 1;
        }
      });
    });

  await Promise.all(fetchPromises);

  return { civilStatusCountsByJobPack };
};

//--------------------------------------------------------------------------------------------------

// In-memory cache for feature service names
const serviceNameCache = new Map();

// Find Feature Service by OLT name and feature type, returning the service name
export const findFeatureServices = async (oltName, featureType) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "findFeatureServices"))) return null;

  // Construct the expected title based on feature type
  let titlePattern;
  switch (featureType) {
    case "fibre_ducts":
      titlePattern = `VMK_DES_${oltName}_Fibre Duct`;
      break;
    case "chambers":
      titlePattern = `VMK_DES_${oltName}_Chambers`;
      break;
    case "blockages":
      titlePattern = `VMK_SRV_${oltName}_Blockages`;
      break;
    default:
      throw new Error(`Unsupported feature type: ${featureType}`);
  }

  // Check cache first
  const cacheKey = `${oltName}_${featureType}`;
  if (serviceNameCache.has(cacheKey)) {
    return serviceNameCache.get(cacheKey);
  }

  const url = await createUrl(config.AGOL_MAP_SEARCH_URL, {
    q: `type:"Feature Service" "${titlePattern}"`, // Exact title match
    f: "json",
    num: 1, // Limit to 1 result for performance
  });

  try {
    const data = await fetchData(url);
    if (!data?.results?.length) {
      console.warn(`No feature services found for title: ${titlePattern}`);
      return null;
    }

    // Find the service with an exact title match
    const service = data.results.find((item) => item.title === titlePattern);
    if (!service) {
      console.warn(`No exact match found for title: ${titlePattern}`);
      return null;
    }

    const serviceName = service.name; // e.g., VMK_DES_OLT002_Fibre_Duct_4d8f4
    // Store in cache
    serviceNameCache.set(cacheKey, serviceName);
    console.debug(`Found service name for ${titlePattern}: ${serviceName}`);

    return serviceName;
  } catch (error) {
    console.error(
      `Error searching for feature service "${titlePattern}":`,
      error
    );
    return null;
  }
};
