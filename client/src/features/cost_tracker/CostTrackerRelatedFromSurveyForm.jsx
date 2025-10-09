import { StyleSheetManager } from "styled-components";
import isPropValid from "@emotion/is-prop-valid";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
  Resizer,
} from "../../styles/ReportStyles";
import Empty from "../../ui/Empty";
import { useCostTracker } from "./useCostTracker";
import { useRateCard } from "./useRateCard";

import { enrichCostTrackerData } from "../../utils/costTrackerUtils";
import { getCostTrackerRelatedFromSurveyFormColumns } from "./CostTrackerRelatedFromSurveyFormColumns";
import CostTrackerTableSkeletonLoaderForSurveyForm from "./CostTrackerTableSkeletonLoaderForSurveyForm";

function CostTrackerRelatedFromSurveyForm({ jobPackId, GlobalID }) {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const { costtracker, isLoading } = useCostTracker({
    page: currentPage,
    jobPackId,
    GlobalID,
  });

  const { rateCardData, isLoading: isRateCardLoading } = useRateCard();

  // Memoized columns
  const columns = useMemo(
    () => getCostTrackerRelatedFromSurveyFormColumns(),
    []
  );

  // Enrich cost tracker data
  const enrichedCostTracker = useMemo(
    () => enrichCostTrackerData(costtracker, rateCardData),
    [costtracker, rateCardData]
  );

  const table = useReactTable({
    data: enrichedCostTracker,
    columns,
    state: {
      columnVisibility: {
        CreationDate: false,
        supervisor: false,
        address: false,
      },
    },
    manualPagination: true,
    columnResizeMode: "onChange",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading || isRateCardLoading)
    return <CostTrackerTableSkeletonLoaderForSurveyForm />;

  return (
    <StyleSheetManager shouldForwardProp={isPropValid}>
      <>
        {enrichedCostTracker.length > 0 ? (
          <>
            <TableContainer>
              <Table type="tbl-cost-tracker-for-survey-form">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <Tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <Th
                          type="th-cost-tracker"
                          key={header.id}
                          column={header.column}
                          style={{
                            ...header.column.columnDef.headerStyle,
                            width: header.getSize(),
                            minWidth: header.column.columnDef.minSize || 100,
                            maxWidth: header.column.columnDef.maxSize || 500,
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
                          type="td-cost-tracker"
                          key={cell.id}
                          column={cell.column}
                          style={{
                            ...cell.column.columnDef.cellStyle,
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
          </>
        ) : (
          <Empty dataName="Related Cost Tracker" />
        )}
      </>
    </StyleSheetManager>
  );
}

export default CostTrackerRelatedFromSurveyForm;
