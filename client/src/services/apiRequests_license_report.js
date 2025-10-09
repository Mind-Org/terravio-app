import { PAGE_SIZE_REPORTS } from "../utils/constants";
import { createUrl, fetchData, handleAxiosError } from "../utils/helpers";
import { ENDPOINTS } from "./apiRequests_civil";

// License Report fetch data getLicenseReportData function (unchanged)
export const getLicenseReportData = async ({
  page = 1,
  limit = PAGE_SIZE_REPORTS,
  sortDirection = "asc",
  startDate,
  endDate,
} = {}) => {
  const offset = (page - 1) * limit;

  try {
    const whereClause = `license_validate_to IS NOT NULL AND license_validate_to >= '${startDate}' AND license_validate_to <= '${endDate}'`;

    const totalCountUrl = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: whereClause,
      returnCountOnly: true,
      f: "json",
    });
    const totalCountData = await fetchData(totalCountUrl);
    const totalLicenseCount = totalCountData.count || 0;

    const child3Url = await createUrl(ENDPOINTS.CHILD_HIDDEN_LAYER_3, {
      where: whereClause,
      outFields: "*",
      orderByFields: `license_validate_to ${sortDirection}`,
      resultRecordCount: limit,
      resultOffset: offset,
      f: "json",
    });
    const child3Data = await fetchData(child3Url);

    if (
      !child3Data ||
      !child3Data.features ||
      !Array.isArray(child3Data.features)
    ) {
      return { licenseObjects: [], totalLicenseCount };
    }

    const childObjects = child3Data.features.map(
      (feature) => feature.attributes
    );

    // Fetch parent layer data in chunks to avoid URL length issues
    const parentGlobalIds = childObjects.map((child) => child.parent_global_id);
    const chunkSize = 10; // Adjust based on testing
    const parentObjects = [];

    for (let i = 0; i < parentGlobalIds.length; i += chunkSize) {
      const chunk = parentGlobalIds.slice(i, i + chunkSize);
      const parentUrl = await createUrl(ENDPOINTS.PARENT_LAYER, {
        where: `GlobalID IN (${chunk.map((id) => `'${id}'`).join(",")})`,
        outFields: "*",
        f: "json",
      });
      const parentData = await fetchData(parentUrl);
      if (parentData.features) {
        parentObjects.push(
          ...parentData.features.map((feature) => feature.attributes)
        );
      }
    }

    const licenseObjects = childObjects.map((child) => {
      const parent =
        parentObjects.find((p) => p.GlobalID === child.parent_global_id) || {};
      return {
        mrl_license_no: parent.mrl_license_no || "N/A",
        job_pack_id: parent.job_pack_id || "N/A",
        license_status: child.license_status,
        license_validate_to: child.license_validate_to
          ? new Date(child.license_validate_to).toLocaleDateString()
          : "N/A",
        license_notes: child.license_notes || "No notes",
        rawLicenseValidateTo: child.license_validate_to,
      };
    });

    return { licenseObjects, totalLicenseCount };
  } catch (error) {
    handleAxiosError(error);
    return { licenseObjects: [], totalLicenseCount: 0 };
  }
};
