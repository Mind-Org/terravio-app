import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import Pagination from "../../ui/Pagination";
import {
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";
import { useDomainMappings } from "../../services/useDomainMap";
import Empty from "../../ui/Empty";
import CostTrackerTableSkeletonLoader from "./CostTrackerTableSkeletonLoader";
import {
  COST_TRACKER_ACTIVITY_LOG,
  PAGE_SIZE_REPORTS,
} from "../../utils/constants";
import { useRateCard } from "./useRateCard";
import { getCostTrackerTableHistoryColumns } from "./CostTrackerTableHistoryColumns";
import { useCostTrackerExport } from "../../hooks/useCostTrackerExport";
import { enrichCostTrackerData } from "../../utils/costTrackerUtils";
import { useCostTrackerHistory } from "./useCostTrackerHistory";

function CostTrackerTableHistory({ jobPackId }) {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const [sorting, setSorting] = useState([{ id: "editdate", desc: true }]);
  const { domainMappings } = useDomainMappings(0, COST_TRACKER_ACTIVITY_LOG);
  const sortBy = sorting[0]
    ? `${sorting[0].id}-${sorting[0].desc ? "desc" : "asc"}`
    : "editdate-desc";
  const { costtracker_logs, isLoading, totalCount, error } =
    useCostTrackerHistory({
      page: currentPage,
      sortBy,
      jobPackId,
    });
  const { rateCardData, isLoading: isRateCardLoading } = useRateCard();
  const { isLoading: isExportLoading } = useCostTrackerExport({
    jobPackId,
    rateCardData,
    sorting,
  });

  // Memoized columns
  const columns = useMemo(
    () => getCostTrackerTableHistoryColumns(domainMappings),
    [domainMappings]
  );

  // Enrich cost tracker data
  const enrichedCostTracker = useMemo(
    () => enrichCostTrackerData(costtracker_logs, rateCardData),
    [costtracker_logs, rateCardData]
  );

  const table = useReactTable({
    data: enrichedCostTracker,
    columns,

    state: {
      sorting,
      columnVisibility: {
        editdate: false,
      },
    },
    manualPagination: true,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading || isRateCardLoading || isExportLoading)
    return <CostTrackerTableSkeletonLoader />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      {/* <CostTrackerControls>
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
      </CostTrackerControls> */}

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
                        type="th-cost-tracker"
                        key={header.id}
                        style={header.column.columnDef.headerStyle || {}}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: " 🔼",
                          desc: " 🔽",
                        }[header.column.getIsSorted()] ?? null}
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
                        type="td-cost-tracker"
                        key={cell.id}
                        style={cell.column.columnDef.cellStyle || {}}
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
  );
}

export default CostTrackerTableHistory;
