import { vmk_commercial_status } from "../data/data-vm-mapping";
import { formatDateVM } from "./helpers";

// Determine rate based on Recorded_Date
export const getRate = (recordedDate, rateCardItem, rateType) => {
  let monthYear = "";
  const date = new Date(recordedDate);
  if (rateType === "afp") {
    monthYear = new Date("2025-01-01");
    return date >= monthYear ? rateCardItem.new_rate : rateCardItem.old_rate;
  } else if (rateType === "contractor") {
    monthYear = new Date("2025-02-01");
    return date >= monthYear
      ? rateCardItem.contractor_rate_new
      : rateCardItem.contractor_rate_old;
  }
};

// Enrich cost tracker data with afp_value and contractor_value
export const enrichCostTrackerData = (costtracker, rateCardData) => {
  let afp_value = 0.0;
  let contractor_value = 0.0;
  let rateAFP = 0;
  let rateContractor = 0;

  if (!costtracker || !rateCardData) return costtracker || [];

  return costtracker.map((item) => {
    const formattedSorCode = item.sor_code
      ? item.sor_code.split("-")[0].trim()
      : "";

    const rateCardItem = rateCardData.find(
      (rc) => rc.sor_code === formattedSorCode
    );

    if (rateCardItem && item.Quantity_Summary) {
      rateAFP = getRate(item.Recorded_Date, rateCardItem, "afp");
      rateContractor = getRate(item.Recorded_Date, rateCardItem, "contractor");

      // computation to get the afp_value and contractor_value and with Traffic Management exception
      if (
        item.work_type === "Traffic Management" ||
        item.work_type === "adHOC" ||
        ["Additional Cost"].includes(item.sor_code)
      ) {
        afp_value = item.afp_value;
        contractor_value = item.contractor_value;
      } else {
        afp_value = (
          item.Quantity_Summary *
          rateAFP *
          (1 + item.uplift_percentage)
        ).toFixed(2);

        contractor_value = (
          item.Quantity_Summary *
          rateContractor *
          (1 + item.uplift_percentage)
        ).toFixed(2);
      }
    } else {
      // If no rateCardItem or Quantity_Summary, use database values
      afp_value = item.afp_value || 0.0;
      contractor_value = item.contractor_value || 0.0;
    }

    return {
      ...item,
      afp_value,
      contractor_value,
    };
  });
};

// Prepare CSV data
export const prepareCsvData = (data) => {
  return data.map((row) => ({
    Job_Pack_ID: row.Job_Pack_ID || "N/A",
    data_details: row.data_details || 0,
    sor_code: row.sor_code
      ? row.sor_code.replace(/^"|"$/g, "").split("-")[0].trim()
      : "N/A",
    sor_description: row.sor_description
      ? typeof row.sor_description === "string"
        ? row.sor_description.replace(/^"|"$/g, "").trim()
        : "null"
      : "null",
    commercial_status: vmk_commercial_status[row.commercial_status] || "null",
    Quantity_Summary: row.Quantity_Summary || 0,
    structure: row.structure || "N/A",
    OLT_Name: row.OLT_Name || "N/A",
    ent_status: row.ent_status || "N/A",
    Job_Pack_Status: row.Job_Pack_Status || "N/A",
    License_Number: row.License_Number || "N/A",
    License_status: row.License_status || "N/A",
    Civils_Crew: row.Civils_Crew || "N/A",
    Recorded_By: row.Recorded_By || "N/A",
    Recorded_Date: row.Recorded_Date ? formatDateVM(row.Recorded_Date) : "N/A",
    work_type: row.work_type || "N/A",
    uplift: row.uplift || "N/A",
    contractor_pro_forma: row.contractor_pro_forma || "N/A",
    po: row.po || "N/A",
    afp: row.afp || "N/A",
    comments: row.comments || "N/A",
    contractor_value: row.contractor_value || 0.0,
    afp_value: row.afp_value || 0.0,
    line_unique: row.line_unique || 0,
    // hidden fields on actual table but not on the pdf
    CreationDate: row.CreationDate ? formatDateVM(row.CreationDate) : "N/A",
    supervisor: row.supervisor || "N/A",
    address: row.address || "N/A",
  }));
};

// Generate dynamic filename
export const getDynamicFilename = (extension) => {
  const now = new Date();
  const dateStr = now
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    .replace(/\//g, "-");
  const timeStr = now.toTimeString().slice(0, 5).replace(":", "");
  return `cost_tracker_report_${dateStr}-${timeStr}.${extension}`;
};
