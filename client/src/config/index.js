import { BUILD_CHANGE_REQUEST } from "../utils/constants";

// src/config/index.js
const config = {
  // ArcGIS Base URLs
  AGOL_BASE_URL: import.meta.env.VITE_AGOL_BASE_URL, // services/VMK_Civils_Status_Boundary
  AGOL_SERVICES_URL: import.meta.env.VITE_AGOL_SERVICES_URL, // ...services/

  // Survey Form URLs
  AGOL_FIBREDUCT_SURVEY_FORM: import.meta.env.VITE_AGOL_FIBREDUCT_SURVEY_FORM,
  AGOL_CHAMBER_SURVEY_FORM: import.meta.env.VITE_AGOL_CHAMBER_SURVEY_FORM,
  AGOL_BLOCKAGE_SURVEY_FORM_COMPLETION: import.meta.env
    .VITE_AGOL_BLOCKAGE_SURVEY_FORM_COMPLETION,
  AGOL_BLOCKAGE_SURVEY_FORM_RAISED: import.meta.env
    .VITE_AGOL_BLOCKAGE_SURVEY_FORM_RAISED,

  ARCGIS_CLIENT_ID: import.meta.env.VITE_ARCGIS_CLIENT_ID,
  ARCGIS_CLIENT_SECRET: import.meta.env.VITE_ARCGIS_CLIENT_SECRET,
  ARCGIS_REDIRECT_URI: import.meta.env.VITE_ARCGIS_REDIRECT_URI,
  ARCGIS_AUTH_URL: import.meta.env.VITE_ARCGIS_AUTH_URL,
  ARCGIS_TOKEN_URL: import.meta.env.VITE_ARCGIS_TOKEN_URL,
  ARCGIS_COMMUNITY_URL: import.meta.env.VITE_ARCGIS_COMMUNITY_URL,

  AGOL_TOKEN: import.meta.env.VITE_TOKEN,

  AGOL_PORTAL_URL: import.meta.env.VITE_AGOL_PORTAL_URL,
  AGOL_MAP_URL: import.meta.env.VITE_AGOL_MAP_URL,
  AGOL_MAP_SEARCH_URL: import.meta.env.VITE_AGOL_MAP_SEARCH_URL,

  ORS_DIRECTION_EP: import.meta.env.VITE_ORS_DIRECTION_EP,
  ORS_GEOCODE_EP: import.meta.env.VITE_ORS_GEOCODE_EP,

  // Environment Detection
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  mode: import.meta.env.MODE,
};

export default config;

// CONSTANT config Endpoints for Features (fibre_ducts, chambers and blockages)
export const FIBRE_DUCT_SURVEY_FORM_URL = config.AGOL_FIBREDUCT_SURVEY_FORM;
export const CHAMBER_SURVEY_FORM_URL = config.AGOL_CHAMBER_SURVEY_FORM;
export const BLOCKAGE_SURVEY_FORM_URL_COMPLETION =
  config.AGOL_BLOCKAGE_SURVEY_FORM_COMPLETION;
export const BLOCKAGE_SURVEY_FORM_URL_RAISED =
  config.AGOL_BLOCKAGE_SURVEY_FORM_RAISED;

// Centralized OLT-specific URL mappings for all feature types
const OLT_URL_MAPPINGS = {
  fibre_ducts: {
    OLT001: "VMK_DES_OLT002_Fibre_Duct_4d8f4",
    OLT003: "VMK_DES_OLT002_Fibre_Duct_4d8f4_f8ddd",
    OLT008: "VMK_DES_OLT008_new_Fibre%20Duct",
    OLT012: "VMK_DES_OLT012_Fibre%20Duct_kostas",
    OLT014: "VMKnew_DES_OLT014_Fibre%20Duct",
    OLT061: "VMK_DES_OLT012_Fibre%20Duct",
    OLT061_Stamullen: "VMK_DES_OLT061_Fibre%20Duct",
    OLT150: "VMK_DES_OLT150_Fibre%20Duct_kostas_new",
    OLT156: "VMK_DES_new_OLT156_Fibre%20Duct",
    OLT198: "VMK_DES_OLT198_Fibre%20Duct_updated",
    OLT204: "VMK_DES_OLT204_Fibre%20Duct_kostas_new",
    OLT223: "VMK_DES_new_OLT223_Fibre%20Duct",
  },
  chambers: {
    OLT001: "VMK_DES_OLT002_Chambers_56968",
    OLT003: "VMK_DES_OLT002_Chambers_56968_e1485",
    OLT008: "VMK_DES_OLT008_new_Chambers",
    OLT012: "VMK_DES_OLT012_Chambers_kostas",
    OLT015: "VMKnew2_DES_OLT015_Chambers",
    OLT061: "VMK_DES_OLT012_Chambers",
    OLT061_Stamullen: "VMK_DES_OLT061_Chambers",
    OLT156: "VMK_DES_new_OLT156_Chambers",
    OLT223: "VMK_DES_new_OLT223_Chambers",
    OLT224: "VMK_DES_OLT224_Chambers_new",
  },
  blockages: {
    OLT001: "VMK_DES_OLT002_Blockages_f96c2",
    OLT002: "VMK_DES_OLT002_Blockages",
    OLT003: "VMK_DES_OLT002_Blockages_f96c2_90a55",
    OLT008: "VMK_SRV_OLT008_new_Blockages",
    OLT012: "VMK_SRV_OLT012_Blockages_kostas",
    OLT061: "VMK_SRV_OLT012_Blockages",
    OLT061_Stamullen: "VMK_SRV_OLT061_Blockages",
    OLT198: "VMK_SRV_OLT198_Blockages_new",
  },
};

// Helper function to generate service URLs
const generateServiceUrl = (oltName, featureType, endpointType = "query") => {
  const serviceName =
    OLT_URL_MAPPINGS[featureType][oltName] ||
    (featureType === "blockages"
      ? `VMK_SRV_${oltName}_Blockages`
      : `VMK_DES_${oltName}_${
          featureType === "fibre_ducts"
            ? "Fibre%20Duct"
            : featureType === "chambers"
            ? "Chambers"
            : "Blockages"
        }`);
  return `${config.AGOL_SERVICES_URL}/${serviceName}/FeatureServer/0/${endpointType}`;
};

// CONSTANT config Endpoints for Features (fibre_ducts, chambers and blockages)
export const ENDPOINT_FEATURE_TYPE_CONFIG = {
  fibre_ducts: {
    childEndpoint: `${FIBRE_DUCT_SURVEY_FORM_URL}/0/query`,
    childEndpoint_Attachment: `${FIBRE_DUCT_SURVEY_FORM_URL}/0/queryAttachments`,
    serviceUrlPattern: (oltName) =>
      generateServiceUrl(oltName, "fibre_ducts", "query"),
    childEndpoint_updateFeatures: (oltName) =>
      generateServiceUrl(oltName, "fibre_ducts", "updateFeatures"),
    parentIdField: "parent_globalid",
    requiresStatusFilter: true,
  },
  chambers: {
    childEndpoint: `${CHAMBER_SURVEY_FORM_URL}/0/query`,
    childEndpoint_Attachment: `${CHAMBER_SURVEY_FORM_URL}/0/queryAttachments`,
    serviceUrlPattern: (oltName) =>
      generateServiceUrl(oltName, "chambers", "query"),
    childEndpoint_updateFeatures: (oltName) =>
      generateServiceUrl(oltName, "chambers", "updateFeatures"),
    parentIdField: "parent_global_id",
    requiresStatusFilter: true,
  },
  blockages: {
    childEndpoint_raised: `${BLOCKAGE_SURVEY_FORM_URL_RAISED}/0/query`,
    childEndpoint_raised_Attachment: `${BLOCKAGE_SURVEY_FORM_URL_RAISED}/0/queryAttachments`,
    childEndpoint_completion: `${BLOCKAGE_SURVEY_FORM_URL_COMPLETION}/0/query`,
    childEndpoint_completion_Attachment: `${BLOCKAGE_SURVEY_FORM_URL_COMPLETION}/0/queryAttachments`,
    serviceUrlPattern: (oltName) =>
      generateServiceUrl(oltName, "blockages", "query"),
    childEndpoint_updateFeatures: (oltName) =>
      generateServiceUrl(oltName, "blockages", "updateFeatures"),
    parentIdField: "parent_global_id",
    requiresStatusFilter: false,
  },
};
// config Endpoints for SLD (Splice Closures and Feeder Cables)
export const EP_SLD_CONF = {
  // nodes
  splice_closures: {
    serviceUrlPattern: (oltName) =>
      `${config.AGOL_SERVICES_URL}/VMK_DES_OLT${oltName}_Splice%20Closures/FeatureServer/0/query`,
  },
  // edges
  feeder_cables: {
    serviceUrlPattern: (oltName) =>
      `${config.AGOL_SERVICES_URL}/VMK_DES_OLT${oltName}_Feeder%20Cable/FeatureServer/0/query`,
  },
  // network_dependencies
  network_dependencies: {
    serviceUrlPattern: () =>
      `${config.AGOL_SERVICES_URL}/network_dependencies/FeatureServer/0/query`,
  },
  // VM_Build_Managment_V2
  build_change_request: {
    serviceUrlPattern: () =>
      `${config.AGOL_SERVICES_URL}/${BUILD_CHANGE_REQUEST}/0/query`,
    serviceUrlPattern_Attachment: `${config.AGOL_SERVICES_URL}/${BUILD_CHANGE_REQUEST}/0/queryAttachments`,
    childEndpoint: `${config.AGOL_SERVICES_URL}/${BUILD_CHANGE_REQUEST}/1/query`,
    // childEndpoint_Attachment: `${config.AGOL_SERVICES_URL}/${BUILD_CHANGE_REQUEST}/1/queryAttachments`,
  },
};
