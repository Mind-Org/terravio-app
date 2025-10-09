import axios, { isAxiosError } from "axios";
import config from "../config";
import { createUrl, fetchData, handleAxiosError } from "../utils/helpers";
import { getToken } from "./arcgisAuth";
import { ENDPOINTS } from "./apiRequests_civil";

// get Web Maps via ArcGIS
export const getWebMaps = async () => {
  try {
    const token = getToken();
    if (!token) {
      throw new Error("No valid token available");
    }

    const searchUrl = await createUrl(config.AGOL_MAP_SEARCH_URL, {
      q: 'title:"Job Pack Boundaries" type:"Web Map"',
      f: "json",
      token: token,
    });

    const response = await fetchData(searchUrl);
    const webMaps = response.results.map((item) => ({
      id: item.id,
      title: item.title,
    }));

    return { webMaps };
  } catch (error) {
    handleAxiosError(error);
    return { webMaps: [] };
  }
};

// POST openroute service
export const callActionDirectionForMap = async ({ stops }) => {
  try {
    // Filter out invalid coordinates
    const validStops = stops.filter(
      ([lng, lat]) => !isNaN(lng) && !isNaN(lat) && lng !== 0 && lat !== 0
    );
    if (validStops.length < 2) {
      throw new Error(
        "At least two valid coordinates are required for routing."
      );
    }
    const response = await axios.post(
      `${config.ORS_DIRECTION_EP}/driving-car/geojson`,
      {
        coordinates: validStops,
        instructions: true,
        extra_info: ["waytype", "surface"],
        format: "geojson",
      },
      {
        headers: {
          Authorization: import.meta.env.VITE_ORS_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    const errorMessage = error.response
      ? `ORS API Error: ${
          error.response.data.error?.message || error.response.statusText
        }`
      : `Network Error: ${error.message}`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }
};

export const getAllPolygonForMap = async ({ job_pack_id = "" } = {}) => {
  try {
    const parentFilters = [];
    if (job_pack_id)
      parentFilters.push(`job_pack_id_number LIKE '%${job_pack_id}%'`);

    const parentWhereClause =
      parentFilters.length > 0 ? parentFilters.join(" AND ") : "1=1";

    const parentUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: parentWhereClause,
      outFields: "*",
      returnCountOnly: false,
      returnIdsOnly: false,
      f: "json",
    });

    const parentData = await fetchData(parentUrl);

    if (
      !parentData ||
      !parentData.features ||
      !Array.isArray(parentData.features)
    ) {
      return { polygonObjects: [] };
    }

    let polygonObjects =
      parentData.features.map((feature) => ({
        job_pack_id_number:
          feature.attributes.job_pack_id_number !== undefined
            ? feature.attributes.job_pack_id_number
            : "No Job Pack ID",
        address:
          feature.attributes.address !== undefined
            ? feature.attributes.address
            : "No Address",
        coordinates:
          feature.attributes.coordinates !== undefined
            ? feature.attributes.coordinates
            : "No Coordinates",
      })) || [];

    return { polygonObjects };
  } catch (error) {
    handleAxiosError(error);
    return { polygonObjects: [] };
  }
};

// Geocode address using ORS
export const geocodeAddress = async (address) => {
  try {
    const response = await axios.get(`${config.ORS_GEOCODE_EP}/search`, {
      params: {
        api_key: import.meta.env.VITE_ORS_API_KEY,
        text: address,
        size: 1, // Return only the top result
      },
    });
    const { features } = response.data;
    if (features && features.length > 0) {
      const [lng, lat] = features[0].geometry.coordinates;
      return { lat, lng };
    }
    return null;
  } catch (error) {
    const errorMessage = error.response
      ? `Geocoding Error: ${
          error.response.data.error?.message || error.response.statusText
        }`
      : `Network Error: ${error.message}`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }
};

// export const getPlaceSuggestions = async (query) => {
//   try {
//     const response = await axios.get(
//       `https://api.openrouteservice.org/geocode/autocomplete?api_key=${
//         import.meta.env.VITE_ORS_API_KEY
//       }&text=${encodeURIComponent(query)}&boundary.country=IE` // Optional: Restrict to a country (e.g., Ireland)
//     );
//     const features = response.data.features || [];
//     return features.map((feature) => ({
//       label: feature.properties.label,
//       coordinates: feature.geometry.coordinates, // [lng, lat]
//     }));
//   } catch (error) {
//     const errorMessage = isAxiosError(error)
//       ? `Autocomplete Error: ${
//           error.response?.data?.error?.message || error.message
//         }`
//       : `Network Error: ${error.message}`;
//     console.error(errorMessage);
//     throw new Error(errorMessage);
//   }
// };
// Reverse geocoding to get place name from coordinates and display atleast 1 location when search using job_pack_id_number
export const reverseGeocode = async (lng, lat) => {
  try {
    const response = await axios.get(
      `https://api.openrouteservice.org/geocode/reverse?api_key=${
        import.meta.env.VITE_ORS_API_KEY
      }&point.lon=${lng}&point.lat=${lat}`
    );
    const features = response.data.features;

    if (features.length > 0) {
      return (
        features[0].properties.label || `${lat.toFixed(6)}, ${lng.toFixed(6)}`
      );
    }
    return null;
  } catch (error) {
    const errorMessage = isAxiosError(error)
      ? `Reverse Geocoding Error: ${
          error.response?.data?.error?.message || error.message
        }`
      : `Network Error: ${error.message}`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }
};
