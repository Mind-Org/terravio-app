import { useQuery } from "@tanstack/react-query";
import { PAGE_SIZE_REPORTS } from "../../utils/constants";
import { getNextWorkingDaysRange } from "../../utils/helpers";
import { getLicenseReportData } from "../../services/apiRequests_license_report";

export function useLicenseReports({ page = 1, sortDirection = "asc" } = {}) {
  const { start, end } = getNextWorkingDaysRange();

  const {
    isLoading,
    data: { licenseObjects = [], totalLicenseCount = 0 } = {},
    error,
  } = useQuery({
    queryKey: ["licenseReports", page, sortDirection],
    queryFn: () => {
      return getLicenseReportData({
        page,
        limit: PAGE_SIZE_REPORTS,
        sortDirection, // Default is "asc" for closest expiration first
        startDate: start.toISOString(),
        endDate: end.toISOString(),
      });
    },
  });

  // Filter licenses to only show those expiring within the 10 working days
  const filteredLicenses = licenseObjects.filter((license) => {
    const expirationDate = new Date(license.rawLicenseValidateTo);
    return expirationDate >= start && expirationDate <= end;
  });

  return { isLoading, licenses: filteredLicenses, totalLicenseCount, error };
}
