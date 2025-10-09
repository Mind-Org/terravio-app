const InputHeaderStyle = {
  color: "var(--color-grey-0)",
  textAlign: "left",
  justifyContent: "end",
};
const InputCellStyle = {
  backgroundColor: "var(--color-grey-0)",
  verticalAlign: "middle",
  textAlign: "left",
  justifyContent: "end",
  fontSize: "1rem",
};

export const getCostTrackerRelatedFromSurveyFormColumns = () => {
  const remToPx = (rem) => parseFloat(rem) * 16;
  return [
    {
      header: "SOR Code",
      accessorKey: "sor_code",
      headerStyle: InputHeaderStyle,
      cellStyle: InputCellStyle,
      minSize: remToPx("10"),
      maxSize: remToPx("10"),
    },
    {
      header: "SOR Description",
      accessorKey: "sor_description",
      headerStyle: InputHeaderStyle,
      cellStyle: InputCellStyle,
      minSize: remToPx("10"),
      maxSize: remToPx("10"),
    },

    {
      header: "Commercial Status",
      accessorKey: "commercial_status",
      cell: ({ getValue }) => getValue() || "-",
      headerStyle: InputHeaderStyle,
      cellStyle: InputCellStyle,
    },

    {
      header: "Quantity Summary",
      accessorKey: "Quantity_Summary",
      headerStyle: InputHeaderStyle,
      cell: ({ getValue }) => getValue().toFixed(2) || "0",
      cellStyle: InputCellStyle,
      minSize: remToPx("7"),
      maxSize: remToPx("10"),
    },
    {
      header: "Contractor Value (€)",
      accessorKey: "contractor_value",
      headerStyle: InputHeaderStyle,
      cellStyle: InputCellStyle,
    },
    {
      header: "AFP Value (€)",
      accessorKey: "afp_value",
      headerStyle: InputHeaderStyle,
      cellStyle: InputCellStyle,
    },

    //-------------BEGIN hidden column see CostTrackerTable.jsx columnVisibility false------------------
    {
      header: "Creation Date",
      accessorKey: "CreationDate",
    },
  ];
};
