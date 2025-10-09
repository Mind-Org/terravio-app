import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper();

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

const remToPx = (rem) => parseFloat(rem) * 16;

export const getSLDBuildChangeRequestColumns = (getBuildChangeDisplayValue) => [
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) =>
      getBuildChangeDisplayValue("status", getValue()) || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("7"),
    maxSize: remToPx("10"),
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    cell: ({ getValue }) =>
      getBuildChangeDisplayValue("priority", getValue()) || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("7"),
    maxSize: remToPx("10"),
  }),
  columnHelper.accessor("build_type", {
    header: "Build Type",
    cell: ({ getValue }) =>
      getBuildChangeDisplayValue("build_type", getValue()) || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("7"),
    maxSize: remToPx("10"),
  }),
  columnHelper.accessor("designer", {
    header: "Designer",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("10"),
    maxSize: remToPx("15"),
  }),
  columnHelper.accessor("bldappby", {
    header: "Approved By",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("10"),
    maxSize: remToPx("15"),
  }),
  columnHelper.accessor("description", {
    header: "Description",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("15"),
    maxSize: remToPx("30"),
  }),
  columnHelper.accessor("bld_notes", {
    header: "Build Notes",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("15"),
    maxSize: remToPx("30"),
  }),
  columnHelper.accessor("coord_notes", {
    header: "Coordinator Notes",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("15"),
    maxSize: remToPx("30"),
  }),
  columnHelper.accessor("des_notes", {
    header: "Designer Notes",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("15"),
    maxSize: remToPx("30"),
  }),
  columnHelper.accessor("map_id", {
    header: "Map ID",
    cell: ({ getValue }) => (
      <a href={getValue()} target="_blank" rel="noopener noreferrer">
        View Map
      </a>
    ),
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("10"),
    maxSize: remToPx("15"),
  }),
  columnHelper.accessor("map_id2", {
    header: "Map ID 2",
    cell: ({ getValue }) => (
      <a href={getValue()} target="_blank" rel="noopener noreferrer">
        View Map 2
      </a>
    ),
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    minSize: remToPx("10"),
    maxSize: remToPx("15"),
  }),
  columnHelper.accessor("CreationDate", {
    header: "Creation Date",
    cell: ({ getValue }) =>
      getValue() ? new Date(getValue()).toLocaleDateString() : "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    enableHiding: true, // Allow hiding this column
  }),
  columnHelper.accessor("Creator", {
    header: "Creator",
    cell: ({ getValue }) => getValue() || "-",
    headerStyle: InputHeaderStyle,
    cellStyle: InputCellStyle,
    enableHiding: true, // Allow hiding this column
  }),
];
