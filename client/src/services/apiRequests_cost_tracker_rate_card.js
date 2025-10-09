import { createUrl, fetchData, handleAxiosError } from "../utils/helpers";
import config from "../config";

// endpoint with expiry token : https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/cost_tracker_rate_card/FeatureServer/0/query?where=1%3D1&outFields=*&returnCountOnly=false&returnIdsOnly=false&returnGeometry=false&f=json&token=mzFcMRqhxzPAoRJavp2MJqPrUAaSRR5LesaMeeGx91RJ8M2uNs7hca9gUfLJ-ylX8RoDaIe07dy7SCaSLl4Bxqn4OvKcNejmMi6p5lfUmobVkZQX5smu5mt5FwRrVVQUWSr4_IvluN1FJ0tzZxOSSI9GPrD3wY0hh20KdMcqfpM.
const VMK_COST_TRACKER_RATE_CARD_FeatureServer0 = `${config.AGOL_SERVICES_URL}/cost_tracker_rate_card/FeatureServer/0`;

const COST_TRACKER_RATE_CARD_ENDPOINT = {
  query: `${VMK_COST_TRACKER_RATE_CARD_FeatureServer0}/query`,
};

export const getRateCardData = async () => {
  try {
    const rateCardUrl = await createUrl(COST_TRACKER_RATE_CARD_ENDPOINT.query, {
      where: "sor_code LIKE 'CV%'",
      outFields: "*",
      returnGeometry: false,
      f: "json",
    });

    const rateCardData = await fetchData(rateCardUrl);

    if (!rateCardData?.features || !Array.isArray(rateCardData.features)) {
      return [];
    }

    return rateCardData.features.map((feature) => feature.attributes);
  } catch (error) {
    handleAxiosError(error);
    return [];
  }
};
