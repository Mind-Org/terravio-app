import axios from "axios";
import { ensureAuthenticated, getToken } from "./arcgisAuth";
import {
  getEndpoint_RedirectOLTNames,
  handleAxiosError,
} from "../utils/helpers";
import { ENDPOINT_FEATURE_TYPE_CONFIG } from "../config";

// Update a Civils Feature Record
export const updateFeatureRequest = async ({
  id,
  updates,
  oltName,
  featureType,
}) => {
  // Validate inputs
  if (!oltName) {
    throw new Error("OLT name is required!");
  }

  if (!featureType || !ENDPOINT_FEATURE_TYPE_CONFIG[featureType]) {
    throw new Error(
      "Valid featureType is required: chambers, fibre_ducts, or blockages"
    );
  }

  // Map the feature type to the correct endpoint
  const endpointOltName = getEndpoint_RedirectOLTNames(oltName);

  // Await the childEndpoint_updateFeatures to resolve the URL
  const endpointMap = await ENDPOINT_FEATURE_TYPE_CONFIG[
    featureType
  ].childEndpoint_updateFeatures(endpointOltName);

  const token = await getToken();
  if (!(await ensureAuthenticated(token, "updateFeatureRequest"))) return;

  try {
    const response = await axios.post(
      endpointMap,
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

    return response.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};
