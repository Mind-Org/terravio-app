import { EP_SLD_CONF } from "../config";
import {
  createUrl,
  createUrlForGlobalIds,
  fetchData,
  fetchDataForGlobalids,
  fetchDomainMap,
  getEndpoint_RedirectOLTNames,
} from "../utils/helpers";
import { ensureAuthenticated, getToken } from "./arcgisAuth";

const OUT_FIELDS = {
  splice_closures: "*",
  feeder_cables:
    "GlobalID,OBJECTID,label,status,cab_size,cab_type,length,length_cabling_works,length_ducting_works,length_sub_ducting_work,length_blockages,length_proposed_ducting_works,bcr_no,cabling_status,ent_status",
};

// Generic function to fetch data from a specific feature type
export const fetchDataFromEndpoint = async (
  featureType,
  oltName,
  additionalParams = {}
) => {
  if (!EP_SLD_CONF[featureType]) {
    throw new Error(`Unsupported feature type: ${featureType}`);
  }
  const endpointOltName = getEndpoint_RedirectOLTNames(oltName);
  let whereClause = `(ent_status<>1 OR ent_status IS NULL)`;
  if (featureType === "splice_closures") {
    // enc_type : 2=PoP and 3=PoC
    whereClause = `(ent_status<>1 OR ent_status IS NULL) AND (enc_type NOT IN (3)) AND "label" IS NOT NULL`;
  }

  if (additionalParams.GlobalID) {
    whereClause = `GlobalID='${additionalParams.GlobalID}'`;
  }

  const baseUrl = await EP_SLD_CONF[featureType].serviceUrlPattern(
    endpointOltName
  );
  const baseEndpoint = baseUrl.replace("/query", "");
  const domainMap = await fetchDomainMap(baseEndpoint);

  const url = await createUrl(baseUrl, {
    where: whereClause,
    outFields: OUT_FIELDS[featureType] || "*",
    returnCountOnly: false,
    returnIdsOnly: false,
    returnGeometry: false,
    f: "json",
    ...additionalParams,
  });

  const response = await fetchData(url, `Error fetching data for ${oltName}:`);

  return {
    features: response?.features || [],
    domainMap,
  };
};
// Generic function to fetch and process features
export const fetchFeatures = async (featureType, oltName) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "fetchFeatures"))) return;

  const { features, domainMap } = await fetchDataFromEndpoint(
    featureType,
    oltName
  );

  // Process features as before (map attributes and ensure OBJECTID)
  const processedFeatures = Array.isArray(features)
    ? features.map((item) => ({
        ...item.attributes,
        OBJECTID: item.attributes.OBJECTID,
      }))
    : [];

  return {
    sldData: processedFeatures,
    domainMap,
  };
};

// fetch data from the network_dependencies
export const fetchNetworkDependenciesEP = async (oltName) => {
  const baseUrl = EP_SLD_CONF["network_dependencies"].serviceUrlPattern();
  const baseEndpoint = baseUrl.replace("/query", "");
  const domainMap = await fetchDomainMap(baseEndpoint);

  let whereClause = "1=1";
  if (oltName) {
    const normalizedOlt = oltName.startsWith("OLT") ? oltName : `OLT${oltName}`;
    whereClause = `OLT='${normalizedOlt}'`;
  }

  const url = await createUrl(baseUrl, {
    where: whereClause,
    outFields: "*",
    returnCountOnly: false,
    returnIdsOnly: false,
    returnGeometry: false,
    f: "json",
  });

  try {
    const response = await fetchData(
      url,
      `Error fetching data fetchNetworkDependenciesEP`
    );

    if (!response?.features) {
      throw new Error("No features returned from network_dependencies");
    }

    return {
      features: response.features,
      domainMap,
    };
  } catch (error) {
    console.error("Error in fetchNetworkDependenciesEP:", error);
    throw error;
  }
};

// fetch data from the build_change_request
export const fetchBuildChangeRequestEP = async (featureType, oltName) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "fetchFeatures"))) return;

  const baseUrl = EP_SLD_CONF[featureType].serviceUrlPattern();
  const baseEndpoint = baseUrl.replace("/query", "");
  const domainMap = await fetchDomainMap(baseEndpoint);

  let whereClause = "1=1";
  if (oltName) {
    const normalizedOlt = oltName.startsWith("OLT")
      ? oltName
      : `OLT-${oltName}`;
    whereClause = `olt_name='${normalizedOlt}'`;
  }

  const url = await createUrlForGlobalIds(
    baseUrl,
    {
      where: whereClause,
      outFields: "*",
      returnCountOnly: false,
      returnIdsOnly: false,
      returnGeometry: false,
      f: "json",
    },
    false
  );

  try {
    const response = await fetchDataForGlobalids(url);

    await Promise.all(
      response.features.map(async (feature) => {
        const parentGlobalId = feature.attributes.GlobalID;

        const childFeatures = await fetchBuildRequestChildEP(
          featureType,
          parentGlobalId
        );

        const parentAttachmentGroups = await fetchAttachments(featureType, [
          parentGlobalId,
        ]);

        const parentAttachmentGroup = parentAttachmentGroups.find(
          (group) => group.parentGlobalId === parentGlobalId
        );
        feature.attributes.attachmentInfos = parentAttachmentGroup
          ? parentAttachmentGroup.attachmentInfos.map((attachment) => ({
              ...attachment,
              url: `${attachment.url}?token=${token}`,
            }))
          : [];

        feature.attributes.sub_child_features = childFeatures.map(
          (child) => child.attributes
        );
      })
    );

    return {
      features: response.features,
      domainMap,
    };
  } catch (error) {
    console.error("Error in fetchBuildChangeRequestEP:", error);
    throw error;
  }
};
// Generic function to fetch attachments
const fetchAttachments = async (featureType, globalIds) => {
  let endpoint = EP_SLD_CONF[featureType].serviceUrlPattern_Attachment;

  const url = await createUrl(endpoint, {
    f: "json",
    globalIds: globalIds.join(","),
    returnUrl: true,
  });

  const data = await fetchData(url, `Error fetching attachments:`);
  return data?.attachmentGroups || [];
};

// Generic function to fetch child features (VM_Build_Managment_table_V2)
export const fetchBuildRequestChildEP = async (featureType, un_id) => {
  const normalizedParentGlobalId = un_id.toLowerCase();
  const formattedParentGlobalId = `{${un_id.toUpperCase()}}`;

  const parentIdField = "un_id";
  const whereClause = `(LOWER(${parentIdField}) = '${normalizedParentGlobalId}' OR ${parentIdField} = '${formattedParentGlobalId}')`;

  let endpoint = EP_SLD_CONF[featureType].childEndpoint;

  const url = createUrl(endpoint, {
    where: whereClause,
    outFields: "*",
    returnCountOnly: false,
    returnIdsOnly: false,
    returnGeometry: false,
    f: "json",
  });

  const data = await fetchData(url, `Error fetching child for ${un_id}:`);

  return data?.features || [];
};
