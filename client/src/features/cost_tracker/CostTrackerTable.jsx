import { StyleSheetManager } from "styled-components";
import isPropValid from "@emotion/is-prop-valid";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import { CSVLink } from "react-csv";
import Pagination from "../../ui/Pagination";
import {
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
  Button,
  StickyTh,
  StickyTd,
  Resizer,
} from "../../styles/ReportStyles";
import Empty from "../../ui/Empty";
import CostTrackerTableSkeletonLoader from "./CostTrackerTableSkeletonLoader";
import { PAGE_SIZE_REPORTS } from "../../utils/constants";
import { useCostTracker } from "./useCostTracker";
import { useEditCostTracker } from "./useEditCostTracker";
import AddCostTracker from "./AddCostTracker";
import EditableCell from "./EditableCell";
import { useRateCard } from "./useRateCard";
import { CostTrackerTableColumns } from "./CostTrackerTableColumns";
import { FaFileCsv } from "react-icons/fa6";
import { CostTrackerControls } from "./CostTrackerStyles";
import { useCostTrackerExport } from "../../hooks/useCostTrackerExport";
import {
  enrichCostTrackerData,
  getDynamicFilename,
} from "../../utils/costTrackerUtils";
//import ColumnVisibilityMenu from "../../ui/ColumnVisibilityMenu";

const defaultColumn = {
  cell: EditableCell,
};

function CostTrackerTable({ jobPackId, GlobalID }) {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const [sorting, setSorting] = useState([{ id: "CreationDate", desc: true }]);
  const sortBy = sorting[0]
    ? `${sorting[0].id}-${sorting[0].desc ? "desc" : "asc"}`
    : "CreationDate-desc";
  const { costtracker, isLoading, totalCount, error } = useCostTracker({
    page: currentPage,
    sortBy,
    jobPackId,
    GlobalID,
  });
  const { editCostTracker } = useEditCostTracker();
  const { rateCardData, isLoading: isRateCardLoading } = useRateCard();
  const { exportData, isLoading: isExportLoading } = useCostTrackerExport({
    jobPackId,
    rateCardData,
    sorting,
  });

  // Editable columns
  const editableColumns = useMemo(
    () => [
      "Job_Pack_ID",
      "Job_Pack_Status",
      "structure",
      "OLT_Name",
      "License_Number",
      "License_status",
      "work_type",
      "Civils_Crew",
      "sor_code",
      "uplift",
      "commercial_status",
      "contractor_pro_forma",
      "line_unique",
      "po",
      "afp",
      "comments",
      "Quantity_Summary",
      "contractor_value",
      "afp_value",
    ],
    []
  );

  // Memoized columns
  const columns = useMemo(
    () => CostTrackerTableColumns({ editableColumns }),
    [editableColumns]
  );

  // Enrich cost tracker data
  const enrichedCostTracker = useMemo(
    () => enrichCostTrackerData(costtracker, rateCardData),
    [costtracker, rateCardData]
  );

  const table = useReactTable({
    data: enrichedCostTracker,
    columns,
    defaultColumn,
    state: {
      sorting,
      columnVisibility: {
        CreationDate: false,
        supervisor: false,
        address: false,
      },
    },
    manualPagination: true,
    columnResizeMode: "onChange",
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    meta: {
      updateData: (rowId, columnId, value) => {
        if (!editableColumns.includes(columnId)) return;
        const row = table.getRowModel().rows.find((r) => r.id === rowId);
        if (!row) return;

        const numericFields = [
          "Quantity_Summary",
          "contractor_value",
          "afp_value",
        ];
        const finalValue = numericFields.includes(columnId)
          ? Number(value)
          : value;

        if (row.original[columnId] === finalValue) return;

        const updates = { [columnId]: finalValue };
        editCostTracker({
          id: row.original.OBJECTID,
          updates,
        });
      },
    },
  });

  if (isLoading || isRateCardLoading || isExportLoading)
    return <CostTrackerTableSkeletonLoader />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <StyleSheetManager shouldForwardProp={isPropValid}>
      <>
        <CostTrackerControls>
          <AddCostTracker
            costtracker={enrichedCostTracker}
            title="Add New Cost Tracker"
          />
          {enrichedCostTracker.length > 0 && (
            <Button title="Export to CSV">
              <CSVLink
                data={exportData}
                headers={columns.map((col) => ({
                  label:
                    col.csvHeader ||
                    (typeof col.header === "string"
                      ? col.header
                      : col.header()?.props?.children[0]),
                  key: col.accessorKey,
                }))}
                filename={getDynamicFilename("csv")}
              >
                <FaFileCsv /> <span>Export to CSV</span>
              </CSVLink>
            </Button>
          )}
          {/* <ColumnVisibilityMenu /> */}
        </CostTrackerControls>

        {enrichedCostTracker.length > 0 ? (
          <>
            <Pagination count={totalCount} pageSize={PAGE_SIZE_REPORTS} />

            <TableContainer>
              <Table type="tbl-cost-tracker">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <Tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <Th
                          as={
                            header.column.columnDef.meta?.sticky ? StickyTh : Th
                          }
                          type="th-cost-tracker"
                          key={header.id}
                          column={header.column}
                          style={{
                            ...header.column.columnDef.headerStyle,
                            width: header.getSize(),
                            minWidth: header.column.columnDef.minSize || 100,
                            maxWidth: header.column.columnDef.maxSize || 500,
                            position: header.column.columnDef.meta?.sticky
                              ? "sticky"
                              : undefined,
                            left:
                              header.column.columnDef.meta?.leftOffset || -0.5,
                            zIndex: header.column.columnDef.meta?.sticky
                              ? 3
                              : undefined,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              position: "relative",
                            }}
                          >
                            {/* Wrap the header content in a span with the sorting handler */}
                            <span
                              onClick={header.column.getToggleSortingHandler()}
                              style={{ cursor: "pointer", flex: 1 }}
                            >
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                              {header.column.getIsSorted() && (
                                <span>
                                  {header.column.getIsSorted() === "asc"
                                    ? " 🔼"
                                    : " 🔽"}
                                </span>
                              )}
                            </span>
                            {/* Resizer remains independent */}
                            <Resizer
                              onMouseDown={header.getResizeHandler()}
                              onTouchStart={header.getResizeHandler()}
                              onDoubleClick={() => header.column.resetSize()}
                              className={
                                header.column.getIsResizing()
                                  ? "isResizing"
                                  : ""
                              }
                            />
                          </div>
                        </Th>
                      ))}
                    </Tr>
                  ))}
                </thead>
                <TableContainerBody>
                  {table.getRowModel().rows.map((row) => (
                    <Tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <Td
                          as={
                            cell.column.columnDef.meta?.sticky ? StickyTd : Td
                          }
                          type="td-cost-tracker"
                          key={cell.id}
                          column={cell.column}
                          style={{
                            ...(typeof cell.column.columnDef.cellStyle ===
                            "function"
                              ? cell.column.columnDef.cellStyle({
                                  row: cell.row,
                                })
                              : cell.column.columnDef.cellStyle),
                            position: cell.column.columnDef.meta?.sticky
                              ? "sticky"
                              : undefined,
                            left:
                              cell.column.columnDef.meta?.leftOffset || -0.5,
                            zIndex: cell.column.columnDef.meta?.sticky
                              ? 2
                              : undefined,
                          }}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </Td>
                      ))}
                    </Tr>
                  ))}
                </TableContainerBody>
              </Table>
            </TableContainer>
            <Pagination count={totalCount} pageSize={PAGE_SIZE_REPORTS} />
          </>
        ) : (
          <Empty dataName="Cost Tracker" />
        )}
      </>
    </StyleSheetManager>
  );
}

export default CostTrackerTable;
