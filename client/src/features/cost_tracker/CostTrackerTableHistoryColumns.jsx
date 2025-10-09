import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { formatDateVM } from "../../utils/helpers";

export const getCostTrackerTableHistoryColumns = (
  domainMappings,
  editableColumns = ""
) => {
  const getDisplayValue = createGetDisplayValue(domainMappings);
  return [
    {
      header: "Attribute Name",
      csvHeader: "attirbute_name",
      accessorKey: "attirbute_name",
    },
    {
      header: "Data Status",
      csvHeader: "data_status",
      accessorKey: "data_status",
      cell: ({ getValue }) => getDisplayValue("data_status", getValue()) || "-",
    },
    {
      header: "Previous Value",
      csvHeader: "previous_value",
      accessorKey: "previous_value",
    },
    {
      header: "Updated Value",
      csvHeader: "updated_value",
      accessorKey: "updated_value",
    },
    {
      header: "Edit Date",
      csvHeader: "editdate",
      accessorKey: "editdate",
      cell: ({ getValue }) => {
        const value = getValue();
        return value ? formatDateVM(value) : "N/A";
      },
    },
    {
      header: "Editor",
      csvHeader: "editor",
      accessorKey: "editor",
    },
  ];
};
