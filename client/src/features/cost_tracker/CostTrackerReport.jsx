import { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import CostTrackerReportSkeletonLoader from "./CostTrackerReportSkeletonLoader";
import {
  ReportContainer,
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  TotalRow,
  Tr,
} from "../../styles/ReportStyles";
import Empty from "../../ui/Empty";
import { useCostTrackerReport } from "./useCostTrackerReport";
import { useRateCard } from "./useRateCard";
import { enrichCostTrackerData } from "../../utils/costTrackerUtils";
import { vmk_commercial_status } from "../../data/data-vm-mapping";
import { useCostTrackerTotals } from "../../context/CostTrackerContext";
import { formatCurrency } from "../../utils/helpers";

function CostTrackerReport({ groupBy }) {
  const isCommercialStatus = groupBy === "commercial_status";
  const groupKey = isCommercialStatus ? "commercial_status" : "contractor";
  const [sorting, setSorting] = useState([{ id: groupKey, desc: false }]);

  const {
    costTrackerDashboardReport,
    isLoading: isReportLoading,
    error,
  } = useCostTrackerReport();
  const { rateCardData, isLoading: isRateCardLoading } = useRateCard();
  const { setTotals } = useCostTrackerTotals();

  // Enrich cost tracker data with computed afp_value and contractor_value
  const enrichedData = useMemo(() => {
    if (!costTrackerDashboardReport || !rateCardData) return [];
    return enrichCostTrackerData(costTrackerDashboardReport, rateCardData);
  }, [costTrackerDashboardReport, rateCardData]);

  // Aggregate enriched data by the specified groupKey and count occurrences
  const aggregatedData = useMemo(() => {
    const dataMap = enrichedData.reduce((acc, item) => {
      let key = item[groupKey] || `No ${groupKey.replace("_", " ")}`;
      if (isCommercialStatus) {
        key =
          item.commercial_status === "No Commercial Status"
            ? "No Commercial Status"
            : vmk_commercial_status[item.commercial_status] ||
              "No Commercial Status";
      }

      const contractorValue = parseFloat(item.contractor_value) || 0;
      const afpValue = parseFloat(item.afp_value) || 0;

      if (!acc[key]) {
        acc[key] = {
          [groupKey]: key,
          total_contractor_value: 0,
          total_afp_value: 0,
          count: 0,
        };
      }

      acc[key].total_contractor_value += contractorValue;
      acc[key].total_afp_value += afpValue;
      acc[key].count += 1;

      return acc;
    }, {});

    return Object.values(dataMap);
  }, [enrichedData, groupKey, isCommercialStatus]);

  // Calculate grand totals
  const grandTotalContractor = useMemo(() => {
    return aggregatedData
      .reduce((sum, item) => sum + (item.total_contractor_value || 0), 0)
      .toFixed(2);
  }, [aggregatedData]);

  const grandTotalAFP = useMemo(() => {
    return aggregatedData
      .reduce((sum, item) => sum + (item.total_afp_value || 0), 0)
      .toFixed(2);
  }, [aggregatedData]);

  const totalCount = useMemo(() => {
    return aggregatedData.reduce((sum, item) => sum + (item.count || 0), 0);
  }, [aggregatedData]);

  // Update context with grand totals and loading state
  useEffect(() => {
    setTotals({
      grandTotalContractor,
      grandTotalAFP,
      isLoading: isReportLoading || isRateCardLoading,
      error: error ? error.message : null,
    });
  }, [
    grandTotalContractor,
    grandTotalAFP,
    isReportLoading,
    isRateCardLoading,
    error,
    setTotals,
  ]);

  const columns = useMemo(
    () => [
      {
        header: isCommercialStatus ? "Commercial Status" : "Contractor",
        accessorKey: groupKey,
        headerStyle: { width: "200px" },
        cellStyle: { width: "200px" },
        cell: ({ row }) =>
          `${row.original[groupKey] || `No ${groupKey.replace("_", " ")}`} (${
            row.original.count
          })`,
      },
      {
        header: "Contractor Value",
        accessorKey: "total_contractor_value",
        headerStyle: { width: "100px" },
        cellStyle: { width: "100px", textAlign: "right" },
        cell: ({ getValue }) => formatCurrency(getValue() || 0),
      },
      {
        header: "AFP Value",
        accessorKey: "total_afp_value",
        headerStyle: { width: "100px" },
        cellStyle: { width: "100px", textAlign: "right" },
        cell: ({ getValue }) => formatCurrency(getValue() || 0),
      },
    ],
    [groupKey, isCommercialStatus]
  );

  const table = useReactTable({
    data: aggregatedData || [],
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isReportLoading || isRateCardLoading)
    return <CostTrackerReportSkeletonLoader />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ReportContainer type="container-dashboard">
      {aggregatedData.length > 0 ? (
        <TableContainer>
          <Table>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <Tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Th
                      key={header.id}
                      style={header.column.columnDef.headerStyle || {}}
                      onClick={header.column.getToggleSortingHandler()}
                      type={groupKey}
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
              <TotalRow>
                <Td style={{ width: "200px" }}>Grand Total ({totalCount})</Td>
                <Td style={{ width: "100px", textAlign: "right" }}>
                  {formatCurrency(grandTotalContractor)}
                </Td>
                <Td style={{ width: "100px", textAlign: "right" }}>
                  {formatCurrency(grandTotalAFP)}
                </Td>
              </TotalRow>
            </TableContainerBody>
          </Table>
        </TableContainer>
      ) : (
        <Empty dataName="Cost Tracker" />
      )}
    </ReportContainer>
  );
}

export default CostTrackerReport;
