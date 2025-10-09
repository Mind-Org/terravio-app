import { AiOutlineEdit } from "react-icons/ai";
import { formatDateVM } from "../../utils/helpers";

const TextAreaColumnCellStyle = (column) => {
  if (column === "sor_description") {
    return {
      backgroundColor: "var(--color-yellow-100)",
      width: "30rem",
      minWidth: "30rem",
      maxWidth: "30rem",
      overflowWrap: "break-word",
      whiteSpace: "normal",
      wordBreak: "auto-phrase",
      boxSizing: "border-box",
      minHeight: "2.5rem",
      verticalAlign: "middle",
      padding: "0.5rem",
    };
  } else {
    return {
      backgroundColor: "var(--color-grey-0)",
      width: "30rem",
      minWidth: "30rem",
      maxWidth: "30rem",
      overflowWrap: "break-word",
      whiteSpace: "normal",
      wordBreak: "auto-phrase",
      boxSizing: "border-box",
      minHeight: "2.5rem",
      verticalAlign: "top",
      padding: "0.5rem",
    };
  }
};

const TextAreaColumnInlineCellStyle = {
  backgroundColor: "var(--color-yellow-100)",
  width: "30rem",
  minWidth: "30rem",
  maxWidth: "30rem",
  overflowWrap: "break-word",
  whiteSpace: "normal",
  wordBreak: "auto-phrase",
  boxSizing: "border-box",
  minHeight: "2.5rem",
  verticalAlign: "middle",
  padding: "0.5rem",
  textAlign: "left",
  direction: "ltr",
};

const InlineEditableHeaderStyle = (column) => {
  if (column === "comments") {
    return {
      backgroundColor: "var(--color-yellow-pure)",
      color: "var(--color-grey-900)",
    };
  } else if (
    column === "sor_code" ||
    column === "OLT_Name" ||
    column === "po" ||
    column === "afp"
  ) {
    return {
      backgroundColor: "var(--color-yellow-pure)",
      color: "var(--color-grey-900)",
      width: "12rem",
      minWidth: "10rem",
    };
  } else {
    return {
      backgroundColor: "var(--color-yellow-pure)",
      color: "var(--color-grey-900)",
      width: "12rem",
      minWidth: "15rem",
    };
  }
};
const InlineEditableCellStyle = {
  backgroundColor: "var(--color-yellow-100)",
  verticalAlign: "middle",
};

const InputHeaderStyle = {
  backgroundColor: "var(--color-yellow-pure)",
  color: "var(--color-grey-900)",
  textAlign: "right",
  justifyContent: "end",
};
const InputCellStyle = {
  backgroundColor: "var(--color-yellow-100)",
  verticalAlign: "middle",
  textAlign: "right",
  justifyContent: "end",
};

const SelectOptionInlineEditableCellStyle = {
  backgroundColor: "var(--color-yellow-100)",
  width: "10rem",
  minWidth: "10rem",
  overflowWrap: "auto-phrase",
  whiteSpace: "normal",
  verticalAlign: "middle",
};

export const CostTrackerTableColumns = ({ editableColumns }) => {
  const remToPx = (rem) => parseFloat(rem) * 16;

  return [
    {
      header: (
        <div>
          Job Pack ID
          {editableColumns.includes("Job_Pack_ID") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "Job_Pack_ID",
      accessorKey: "Job_Pack_ID",
      meta: {
        sticky: "left",
      },
      headerStyle: InlineEditableHeaderStyle("Job_Pack_ID"),
      cellStyle: InlineEditableCellStyle,
      size: remToPx("10"),
      minSize: remToPx("10"),
      maxSize: remToPx("10"),
    },
    {
      header: "Category",
      csvHeader: "Category",
      accessorKey: "data_details",
      meta: {
        sticky: "left",
        leftOffset: remToPx("9.8"),
      },
      headerStyle: InlineEditableHeaderStyle("data_details"),
      cellStyle: InlineEditableCellStyle,
      cell: ({ getValue }) => getValue() || "N/A",
      size: remToPx("10"),
      minSize: remToPx("10"),
      maxSize: remToPx("10"),
    },
    {
      header: () => (
        <div>
          SOR Code
          {editableColumns.includes("sor_code") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "SOR Code",
      accessorKey: "sor_code",
      headerStyle: InlineEditableHeaderStyle("sor_code"),
      cellStyle: InlineEditableCellStyle,
    },
    {
      header: "SOR Description",
      csvHeader: "SOR Description",
      accessorKey: "sor_description",
      headerStyle: InlineEditableHeaderStyle("sor_description"),
      cellStyle: TextAreaColumnCellStyle("sor_description"),
      cell: ({ getValue }) => getValue() || "N/A",
      size: remToPx("15"),
      minSize: remToPx("15"),
      maxSize: remToPx("20"),
    },

    {
      header: () => (
        <div>
          Commercial Status
          {editableColumns.includes("commercial_status") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "commercial_status",
      accessorKey: "commercial_status",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },

    {
      header: () => (
        <div>
          Quantity
          {editableColumns.includes("Quantity_Summary") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "Quantity_Summary",
      accessorKey: "Quantity_Summary",
      headerStyle: InputHeaderStyle,
      cellStyle: InputCellStyle,
    },
    {
      header: "Contractor Value (€)",
      accessorKey: "contractor_value",
      headerStyle: {
        textAlign: "right",
      },
      cellStyle: ({ row }) => {
        return row.original.sor_code === "Additional Cost"
          ? InputCellStyle
          : {};
      },
    },
    {
      header: "AFP Value (€)",
      accessorKey: "afp_value",
      headerStyle: {
        textAlign: "right",
      },
      cellStyle: ({ row }) => {
        return row.original.sor_code === "Additional Cost"
          ? InputCellStyle
          : {};
      },
    },
    {
      header: "Recorded By",
      csvHeader: "Recorded By",
      accessorKey: "Recorded_By",
      cell: ({ getValue }) => getValue() || "N/A",
    },
    {
      header: "Recorded Date",
      csvHeader: "Recorded Date",
      accessorKey: "Recorded_Date",
      cell: ({ getValue }) => {
        const value = getValue();
        return value ? formatDateVM(value) : "N/A";
      },
    },

    {
      header: () => (
        <div>
          Civils Status
          {editableColumns.includes("Job_Pack_Status") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "Job_Pack_Status",
      accessorKey: "Job_Pack_Status",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },

    {
      header: () => (
        <div>
          Structure
          {editableColumns.includes("structure") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "structure",
      accessorKey: "structure",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },

    {
      header: (
        <div>
          OLT Name
          {editableColumns.includes("OLT_Name") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "OLT_Name",
      accessorKey: "OLT_Name",
      headerStyle: InlineEditableHeaderStyle("OLT_Name"),
      cellStyle: InlineEditableCellStyle,
    },
    {
      header: (
        <div>
          License No
          {editableColumns.includes("License_Number") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "License_Number",
      accessorKey: "License_Number",
      headerStyle: InlineEditableHeaderStyle("License_Number"),
      cellStyle: InlineEditableCellStyle,
    },

    {
      header: () => (
        <div>
          License Status
          {editableColumns.includes("License_status") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "License_status",
      accessorKey: "License_status",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },
    {
      header: () => (
        <div>
          Work Type
          {editableColumns.includes("work_type") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "work_type",
      accessorKey: "work_type",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },

    {
      header: () => (
        <div>
          Civils Crew
          {editableColumns.includes("Civils_Crew") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "Civils_Crew",
      accessorKey: "Civils_Crew",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },

    {
      header: () => (
        <div>
          Contractor Pro Forma
          {editableColumns.includes("contractor_pro_forma") && (
            <AiOutlineEdit />
          )}
        </div>
      ),
      csvHeader: "contractor_pro_forma",
      accessorKey: "contractor_pro_forma",
      headerStyle: InlineEditableHeaderStyle(),
      cellStyle: InlineEditableCellStyle,
      size: remToPx("12"),
      minSize: remToPx("15"),
      maxSize: remToPx("12"),
    },
    {
      header: () => (
        <div>
          PO
          {editableColumns.includes("po") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "PO",
      accessorKey: "po",
      headerStyle: InlineEditableHeaderStyle("po"),
      cellStyle: InlineEditableCellStyle,
    },
    {
      header: () => (
        <div>
          AFP
          {editableColumns.includes("afp") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "AFP",
      accessorKey: "afp",
      headerStyle: InlineEditableHeaderStyle("afp"),
      cellStyle: InlineEditableCellStyle,
    },
    {
      header: () => (
        <div>
          Comments
          {editableColumns.includes("comments") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "Comments",
      accessorKey: "comments",
      headerStyle: InlineEditableHeaderStyle("comments"),
      cellStyle: TextAreaColumnInlineCellStyle,
      size: remToPx("15"),
      minSize: remToPx("15"),
      maxSize: remToPx("20"),
    },
    {
      header: (
        <div>
          Uplift
          {editableColumns.includes("uplift") && <AiOutlineEdit />}
        </div>
      ),
      csvHeader: "uplift",
      accessorKey: "uplift",
      headerStyle: InlineEditableHeaderStyle("uplift"),
      cellStyle: SelectOptionInlineEditableCellStyle,
    },

    {
      header: "Line Unique #",
      accessorKey: "line_unique",
      cell: ({ getValue }) => getValue() || 0,
    },
    {
      header: "ENT Status",
      csvHeader: "ENT Status",
      accessorKey: "ent_status",
      cell: ({ getValue }) => getValue() || "N/A",
    },

    //-------------BEGIN hidden column see CostTrackerTable.jsx columnVisibility false------------------
    {
      header: "Creation Date",
      csvHeader: "Creation Date",
      accessorKey: "CreationDate",
      cell: ({ getValue }) => {
        const value = getValue();
        return value ? formatDateVM(value) : "N/A";
      },
    },
    // make sure to added also to costTrackerUtils file to show the value after export : prepareCsvData
    {
      header: "Supervisor",
      csvHeader: "Supervisor",
      accessorKey: "supervisor",
      cell: ({ getValue }) => getValue() || "N/A",
    },
    {
      header: "Address",
      csvHeader: "Address",
      accessorKey: "address",
      cell: ({ getValue }) => getValue() || "N/A",
    },
    //-------------END hidden colums------------------
  ];
};
