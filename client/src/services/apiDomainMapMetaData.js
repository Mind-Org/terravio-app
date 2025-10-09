import config from "../config";
import { createUrl, fetchData } from "../utils/helpers";

// helper for getting the value for CodedValue on ArcGis instead of code number.
export const createGetDisplayValue = (
  domainMap,
  { isDomainLoading = false } = {}
) => {
  return (fieldName, value) => {
    if (isDomainLoading || !domainMap) {
      return value !== null && value !== undefined ? value.toString() : "";
    }

    // Case 1: Map-based domain
    if (domainMap instanceof Map) {
      if (!domainMap.has(fieldName)) {
        return value !== null && value !== undefined ? value.toString() : "";
      }
      const domain = domainMap.get(fieldName);

      // ArcGIS style object
      if (domain && typeof domain.getName === "function") {
        return domain.getName(value) ?? value?.toString();
      }

      // Nested Map
      if (domain instanceof Map) {
        return domain.get(value) ?? value?.toString();
      }
    }

    // Case 2: Plain object mapping
    if (typeof domainMap === "object") {
      if (!domainMap[fieldName]) {
        return value !== null && value !== undefined ? value.toString() : "";
      }
      return domainMap[fieldName][value] ?? value?.toString();
    }

    return value !== null && value !== undefined ? value.toString() : "";
  };
};

/******************* BEGIN This part is for the coded value domain mappings *******************/
//  function to fetch layer metadata for polygon layer (parent layer)
// sample : https://services9.arcgis.com/wmCrRmttiU5vg4gd/ArcGIS/rest/services/VMK_Civils_Status_Boundary/FeatureServer/3/query?where=1%3D1&outFields=*&returnCountOnly=false&returnIdsOnly=false&returnGeometry=false&f=json&token=(NEW TOKEN HERE)

//--------------------CENTRALIZE LAYER-----------------------------------//
async function fetchLayerMetadata(layerId, layerName) {
  const url = await createUrl(
    config.AGOL_SERVICES_URL + `/${layerName}/` + layerId,
    { f: "json" }
  );

  const data = await fetchData(url);

  return data;
}
//  function for getDomainMappings
export async function getDomainMappings(fetchMetadata) {
  const metadata = await fetchMetadata();
  if (!metadata || !metadata.fields) return {};
  const mappings = {};
  for (const field of metadata.fields) {
    if (field.domain && field.domain.type === "codedValue") {
      const fieldMapping = {};
      for (const cv of field.domain.codedValues) {
        fieldMapping[cv.code] = cv.name;
      }
      mappings[field.name] = fieldMapping;
    }
  }

  return mappings;
}
//domain map for centralize layer
export async function getLayerDomainMappings(layerId, layerName) {
  return getDomainMappings(() => fetchLayerMetadata(layerId, layerName));
}
