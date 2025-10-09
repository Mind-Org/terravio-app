import axios from "axios";
import { ensureAuthenticated, getToken } from "./arcgisAuth";
import config from "../config";
import { generateUniqueId, handleAxiosError } from "../utils/helpers";

// Create a new record
export const createCivil = async (newData) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "createCivil"))) return;

  try {
    const response = await axios.post(
      `${config.AGOL_BASE_URL}/0/addFeatures`,
      new URLSearchParams({
        f: "json",
        features: JSON.stringify([{ attributes: newData }]),
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );
    return response.data;
  } catch (error) {
    handleAxiosError(error);
    return null;
  }
};

// Delete a record
export const deleteCivil = async (id) => {
  if (!id) throw new Error("id is required");

  const token = await getToken();
  if (!(await ensureAuthenticated(token, "deleteCivil"))) return;

  try {
    const response = await axios.post(
      `${config.AGOL_BASE_URL}/0/deleteFeatures`,
      new URLSearchParams({
        f: "json",
        objectIds: id,
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    return response.data;
  } catch (error) {
    handleAxiosError(error);
    return null;
  }
};
// Update a Civils Polygon Record
export const updateRequest = async ({ id, updates }) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "updateRequest"))) return;

  try {
    const response = await axios.post(
      `${config.AGOL_BASE_URL}/0/updateFeatures`,
      new URLSearchParams({
        f: "json",
        features: JSON.stringify([
          { attributes: { OBJECTID: id, ...updates } },
        ]),
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );
    return response.data;
  } catch (error) {
    handleAxiosError(error);
  }
};

// function for creating a feature on the child layer
// this will be used in hidden fields for table vmk_web_app
export const createDataToHiddenFields = async (attributes) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "createDataToHiddenFields"))) return;

  try {
    const response = await axios.post(
      `${config.AGOL_BASE_URL}/3/AddFeatures`,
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

// Update Feature (Child Layer) function for updating a feature in the child layer
// this will be used in hidden fields for table vmk_web_app
export const updateDataToHiddenFields = async ({ id, updates }) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "updateDataToHiddenFields"))) return;

  try {
    const response = await axios.post(
      `${config.AGOL_BASE_URL}/3/updateFeatures`,
      new URLSearchParams({
        f: "json",
        features: JSON.stringify([{ attributes: { FID: id, ...updates } }]),
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    if (
      response.data.updateResults &&
      response.data.updateResults.length > 0 &&
      response.data.updateResults[0].success
    ) {
      return {
        success: true,
        objectId: response.data.updateResults[0].objectId,
        globalId: response.data.updateResults[0].globalId,
        data: response.data,
      };
    } else {
      const error = response.data.updateResults?.[0]?.error || {
        description: "Unknown error occurred",
      };
      throw new Error(`Failed to update feature: ${error.description}`);
    }
  } catch (error) {
    handleAxiosError(error);
    return { success: false, error: error.message };
  }
};

// Function to check if a feature exists in the child layer and either update or create it
export const upsertDataToHiddenField = async ({
  parentGlobalId,
  attributes,
}) => {
  const token = await getToken();
  if (!(await ensureAuthenticated(token, "upsertDataToHiddenField"))) return;

  try {
    // First, check if a record exists with the given parent_global_id
    const queryResponse = await axios.get(`${config.AGOL_BASE_URL}/3/query`, {
      params: {
        f: "json",
        where: `parent_global_id='${parentGlobalId}'`,
        outFields: "*",
        returnGeometry: false,
        token,
      },
    });

    // Prepare the attributes object with the parent_global_id
    const featureAttributes = {
      ...attributes,
      parent_global_id: parentGlobalId,
    };

    // Check if a data exists inside the /3/query
    if (queryResponse.data.features && queryResponse.data.features.length > 0) {
      // data exists, UPDATE it updateDataToHiddenFields
      const existingFeature = queryResponse.data.features[0];
      const fid = existingFeature.attributes.FID;

      return await updateDataToHiddenFields({
        id: fid,
        updates: featureAttributes,
      });
    } else {
      // data doesn't exist on the /3/query, CREATE it createDataToHiddenFields
      // Generate a unique ID for the new feature
      const uniqueId = generateUniqueId();

      return await createDataToHiddenFields({
        ...featureAttributes,
        unique_id: uniqueId,
      });
    }
  } catch (error) {
    handleAxiosError(error);
    return { success: false, error: error.message };
  }
};

//--------------------------------------Civil Assign Field-----------------------------------------

export const updateAssignRequest = async ({ id, assignValue }) => {
  if (!id || isNaN(id)) {
    throw new Error("Invalid OBJECTID provided");
  }

  const token = await getToken();
  if (!(await ensureAuthenticated(token, "updateAssignRequest"))) {
    throw new Error("Authentication failed");
  }

  try {
    const response = await axios.post(
      `${config.AGOL_BASE_URL}/0/updateFeatures`,
      new URLSearchParams({
        f: "json",
        features: JSON.stringify([
          { attributes: { OBJECTID: id, assign: assignValue } },
        ]),
        token,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    // Validate ArcGIS response
    if (
      !response.data.updateResults ||
      !response.data.updateResults[0]?.success
    ) {
      throw new Error(
        response.data.updateResults?.[0]?.error?.description ||
          "The specified feature could not be updated or does not exist"
      );
    }

    return response.data;
  } catch (error) {
    console.error("updateAssignRequest error:", error);
    handleAxiosError(error);
    throw error;
  }
};
