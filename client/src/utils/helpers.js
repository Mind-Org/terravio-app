import axios from "axios";
import { format, differenceInDays, formatDistance, parseISO } from "date-fns";
import { RedirectOLTNames } from "./constants";
import { getToken } from "../services/arcgisAuth";
import CodedValueDomain from "@arcgis/core/layers/support/CodedValueDomain";

// Helper function to fetch and build domainMap from layer metadata
// Create a map of field names to CodedValueDomain objects
// https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-CodedValueDomain.html#getName
export const fetchDomainMap = async (baseEndpoint) => {
  const metadataUrl = createUrl(baseEndpoint, { f: "json" });
  const metadata = await fetchData(
    metadataUrl,
    `Error fetching layer metadata:`
  );

  const domainMap = new Map();
  metadata.fields.forEach((field) => {
    if (field.domain && field.domain.type === "codedValue") {
      domainMap.set(
        field.name,
        new CodedValueDomain({
          name: field.domain.name,
          codedValues: field.domain.codedValues,
        })
      );
    }
  });

  return domainMap;
};

//Helper function to create URL with query parameters
export const createUrl = async (baseUrl, params) => {
  const token = await getToken();
  const queryParams = new URLSearchParams({ ...params, token });
  return `${baseUrl}?${queryParams.toString()}`;
};

export const fetchData = async (url) => {
  const resolvedUrl = typeof url === "string" ? url : await url;
  if (!resolvedUrl) return null;
  try {
    const response = await axios.get(resolvedUrl);
    return response.data;
  } catch (error) {
    throw error;
  }
};

//Helper function to create URL with query parameters specially for GlobalIds
export const createUrlForGlobalIds = async (
  baseUrl,
  params,
  usePost = false
) => {
  const token = await getToken();
  if (usePost) {
    return { url: baseUrl, params: { ...params, token } };
  }
  const queryParams = new URLSearchParams({ ...params, token });
  return `${baseUrl}?${queryParams.toString()}`;
};

export const fetchDataForGlobalids = async (urlConfig) => {
  if (!urlConfig) return null;

  try {
    if (typeof urlConfig === "string") {
      // GET request
      const response = await axios.get(urlConfig);
      return response.data;
    } else {
      // POST request
      const { url, params } = urlConfig;
      const response = await axios.post(url, new URLSearchParams(params));

      return response.data;
    }
  } catch (error) {
    throw error;
  }
};

// This function work for both Date objects and strings (which come from Supabase)
export const subtractDates = (dateStr1, dateStr2) =>
  differenceInDays(parseISO(String(dateStr1)), parseISO(String(dateStr2)));

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  })
    .replace("about ", "")
    .replace("in", "In");

// Supabase needs an ISO date string. However, that string will be different on every render because the MS or SEC have changed, which isn't good. So we use this trick to remove any time
export const getToday = function (options = {}) {
  const today = new Date();

  // This is necessary to compare with created_at from Supabase, because it it not at 0.0.0.0, so we need to set the date to be END of the day when we compare it with earlier dates
  if (options?.end)
    // Set to the last second of the day
    today.setUTCHours(23, 59, 59, 999);
  else today.setUTCHours(0, 0, 0, 0);
  return today.toISOString();
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en", { style: "currency", currency: "EUR" }).format(
    value
  );

export const formatDate = (dateStr) =>
  dateStr !== null ? format(parseISO(dateStr), "dd/MM/yyyy") : dateStr;

export const rfiNumberGenerator = () => {
  const rfiArr = Array.from({ length: 9 }, () =>
    Math.floor(Math.random() * 9)
  ).join("");

  return rfiArr;
};

export const statusNo = (field) => {
  return field && Number(field.split(" ")[0].replace(".", ""));
};

export const statusStr = (field) => {
  return field && field.split(" ")[0].replace(".", "");
};

// Utility function to handle errors
export const handleAxiosError = (error) => {
  if (error.response) {
    // Server responded with a status other than 2xx
    console.error(
      `API Error: ${error.response.status} - ${error.response.data}`
    );
    throw new Error(
      error.response.data.message || "An error occurred on the server."
    );
  } else if (error.request) {
    // Request was made but no response received
    console.error("No response received from server:", error.request);
    throw new Error(
      "No response received from the server. Please check your network."
    );
  } else {
    // Error occurred while setting up the request
    console.error("Error creating request:", error.message);
    throw new Error("Error creating the request. Please try again.");
  }
};

// Helper function to get label from options
export const getLabel = (options, filterValue) => {
  const match = options.find((option) => option.value === filterValue);
  return match?.label || filterValue;
};

// Helper for formatting the date in select and input fields for datepicker - modal forms CreateRFIForm
export const formatDateField = (dateStr) => {
  if (!dateStr) return dateStr; // Handles null, undefined, empty string
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr; // Check if date is valid
  return format(date, "yyyy-MM-dd");
};

export const formatDateVM = (dateStr) => {
  if (!dateStr) return ""; // Handle null, undefined, and empty string
  const date = new Date(dateStr);
  if (isNaN(date)) return "Invalid Date"; // Handle incorrect date formats
  return format(date, "dd/MM/yyyy");
};

export const formatDateHHmmss = (dateStr) =>
  dateStr !== null ? format(new Date(dateStr), "dd/MM/yyyy HH:mm:ss") : dateStr;

// helper for generating the DropDown OPtions for Page with Dropdown.
export function generateDropdownOptions(data, labelKey, valueKey) {
  const total = Array.isArray(data)
    ? data.reduce((sum, item) => sum + item[valueKey], 0) // For arrays (like civilsStatus)
    : Object.values(data).reduce((sum, count) => sum + count, 0); // For objects (like oltNames)

  const options = [
    { value: "all", label: `All ${labelKey} (${total})` },
    ...(Array.isArray(data)
      ? data.map((item) => ({
          value: item.code || item[valueKey],
          label: `${item[labelKey]} (${item[valueKey]})`,
        }))
      : Object.entries(data).map(([key, count]) => ({
          value: key,
          label: `${key} (${count})`,
        }))),
  ];

  return options;
}

// redirecting OLTNames if the OLTNames are based on this value in the array : ["OLT210", "OLT211", "OLT212"] they will redirect to OLT209 or other parent OLTs since they dont have Endpoints, Else will use default oltName
export const getEndpoint_RedirectOLTNames = (oltName) =>
  RedirectOLTNames[oltName] || oltName;

// Helper function to handle singular/plural logic
export const getFormWord = (count) => (count === 1 ? "form" : "forms");

// License Report date for 10 working days range
export const isWeekend = (date) => {
  const day = date.getDay();
  return day === 0 || day === 6; // Sunday (0) or Saturday (6)
};

export const getNextWorkingDaysRange = (days = 10) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to midnight
  let currentDate = new Date(today);
  let workingDaysAdded = 0;
  const startDate = new Date(today);

  while (workingDaysAdded < days) {
    currentDate.setDate(currentDate.getDate() + 1);
    if (!isWeekend(currentDate)) {
      workingDaysAdded++;
    }
  }
  return { start: startDate, end: new Date(currentDate) };
};

// Helper function to generate a unique ID
export const generateUniqueId = () => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Helper function to format timestamp to "MMM YYYY" (e.g., "Apr 2025")
export const formatMonthYear = (timestamp) => {
  if (!timestamp) return "";
  const date = new Date(Number(timestamp));
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(date);
};

// Helper function for sor_code processing
export const processSorCode = (value) =>
  value ? value.split("-")[0].trim().slice(0, 5) : "-";

// format the Global ID into uppercase with brackets
export const formatGlobalIDToUpperCaseWithBrackets = (value) =>
  value ? `{${value.toUpperCase()}}` : "-";

// format the Global ID into lowercase without brackets
export const formatGlobalIDToLowerCaseWithoutBracket = (value) =>
  value ? value.replace(/^\{|\}$/g, "").toLowerCase() : "-";

// check and replace if the String has white spaces
export const removeWhiteSpace = (str) => {
  const result = str ? str.replace(/\s/g, "") : str;
  return result;
};

export const distanceInKM = (totalDistance) =>
  (totalDistance / 1000).toFixed(2) + " km";

export const durationInMin = (totalDuration) =>
  (totalDuration / 60).toFixed(2) + " min";

// Format String Capitalize first character within the string and replace the underscore into spacing
export const formatCapStr = (str) => {
  let formatted = str.replace(/_/g, " ");
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

// Date validations for react-hook-form Civil Form
export const dateValidations = {
  notAfterEndDate: (startField, endField) => (value, formValues) => {
    const endDate = formValues[endField];
    if (!value || !endDate) return true; // Skip validation if either date is empty
    return new Date(value) <= new Date(endDate)
      ? true
      : `${formatCapStr(startField)} must be before or on ${formatCapStr(
          endField
        )}.`;
  },
  notBeforeStartDate: (startField, endField) => (value, formValues) => {
    const startDate = formValues[startField];
    if (!value || !startDate) return true; // Skip validation if either date is empty
    if (new Date(value) < new Date(startDate)) {
      return `${formatCapStr(endField)} must be after ${formatCapStr(
        startField
      )}.`;
    }
    return true;
  },
  inLicenseRange:
    (licenseFrom, licenseTo, label = "Date") =>
    (value) => {
      if (!value) return true;
      const date = new Date(value);
      const from = new Date(licenseFrom);
      const to = new Date(licenseTo);

      return date >= from && date <= to
        ? true
        : `${label} must be within License validity period.`;
    },
};

// use in the CivilRow assigned validation
export const showValidationError = ({
  message,
  setValidationErrorType,
  setShowValidationModal,
  modalOpenRef,
}) => {
  setValidationErrorType(message);
  setShowValidationModal(true);

  if (modalOpenRef?.current) {
    modalOpenRef.current.click();
  }
};

// use for SLD css strip var
export const resolveCssVar = (cssVar) => {
  const variable =
    cssVar && typeof cssVar === "string"
      ? cssVar.replace("var(", "").replace(")", "").trim()
      : "--color-grey-900";

  // Resolve the CSS variable to its actual value
  const resolvedColor = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();

  // Return resolved color or fallback to #000000
  return resolvedColor || "var(--color-grey-900)";
};
