import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import styled from "styled-components";
import { useCostTracker } from "./useCostTracker";
import { useSearchParams, Link } from "react-router-dom";
import Pagination from "../../ui/Pagination";
import {
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";
import CostTrackerSkeletonLoader from "./CostTrackerSkeletonLoader";
import { PAGE_SIZE_REPORTS } from "../../utils/constants";
import { useDomainMappings } from "../../services/useDomainMap";
import Empty from "../../ui/Empty";
import AddCostTracker from "./AddCostTracker";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Button from "../../ui/Button";
import { useDeleteCostTracker } from "./useDeleteCostTracker";
import { CheckboxContainer, CostTrackerControls } from "./CostTrackerStyles";

const StyledLink = styled(Link)`
  color: var(--color-blue-700);
  text-decoration: underline;
`;

function CostTrackerTable({ jobPackId }) {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const [sorting, setSorting] = useState([{ id: "Job_Pack_ID", desc: false }]);
  const [selectedRows, setSelectedRows] = useState([]);
  const { domainMappings, isLoading: isDomainLoading } = useDomainMappings(0);
  const { costtracker, isLoading, totalCount, error } = useCostTracker({
    page: currentPage,
    sortDirection: sorting[0]?.desc ? "desc" : "asc",
    jobPackId,
  });
  const { isDeleting, deleteCostTracker } = useDeleteCostTracker();

  const handleCheckboxChange = (rowId) => {
    console.log("Checkbox clicked for rowId:", rowId);
    console.log("Current selectedRows:", selectedRows);
    setSelectedRows((prev) => {
      const newSelectedRows = prev.includes(rowId)
        ? prev.filter((id) => id !== rowId)
        : [...prev, rowId];
      console.log("New selectedRows:", newSelectedRows);
      return newSelectedRows;
    });
  };

  const handleDeleteSelected = () => {
    console.log("Deleting selected rows:", selectedRows);
    if (selectedRows.length > 0) {
      deleteCostTracker(selectedRows, {
        onSuccess: () => {
          setSelectedRows([]); // Reset only after successful deletion
        },
      });
    }
  };

  const columns = useMemo(
    () => [
      {
        header: "Select",
        accessorKey: "select",
        cell: ({ row }) => (
          <CheckboxContainer>
            <input
              type="checkbox"
              onChange={() => handleCheckboxChange(row.original.OBJECTID)}
            />
          </CheckboxContainer>
        ),
        enableSorting: false,
      },
      {
        header: "Structure",
        accessorKey: "structure",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Job Pack ID",
        accessorKey: "Job_Pack_ID",
        cell: ({ getValue }) => {
          const jobPackId = getValue();
          return jobPackId ? (
            <StyledLink to={`/civils?job_pack_id=${jobPackId}`}>
              {jobPackId}
            </StyledLink>
          ) : (
            "N/A"
          );
        },
      },
      {
        header: "OLT Name",
        accessorKey: "OLT_Name",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "ENT Status",
        accessorKey: "ent_status",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Civils Status",
        accessorKey: "Job_Pack_Status",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "License No",
        accessorKey: "License_Number",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "License Status",
        accessorKey: "License_status",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Civils Crew",
        accessorKey: "Civils_Crew",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Recorded By",
        accessorKey: "Recorded_By",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Recorded Date",
        accessorKey: "Recorded_Date",
        cell: ({ getValue }) => {
          const value = getValue();
          return value ? new Date(value).toLocaleDateString() : "N/A";
        },
      },
      {
        header: "Work Type",
        accessorKey: "work_type",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "SOR Code",
        accessorKey: "sor_code",
        cell: ({ getValue }) => {
          const value = getValue();
          return value ? value.split("-")[0].trim() : "N/A";
        },
      },
      {
        header: "Quantity",
        accessorKey: "Quantity_Summary",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Uplift",
        accessorKey: "uplift",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Commercial Status",
        accessorKey: "commercial_status",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
      {
        header: "Contractor Pro Forma",
        accessorKey: "contractor_pro_forma",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
      {
        header: "Line Unique #",
        accessorKey: "line_unique",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
      {
        header: "PO",
        accessorKey: "po",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
      {
        header: "AFP",
        accessorKey: "afp",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
      {
        header: "Contractor Value",
        accessorKey: "contractor_value",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
      {
        header: "AFP Value",
        accessorKey: "afp_value",
        cell: ({ getValue }) => getValue() || "N/A",
        headerStyle: {
          backgroundColor: "var(--color-yellow-pure)",
        },
        cellStyle: {
          backgroundColor: "var(--color-yellow-100)",
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: costtracker || [],
    columns,
    state: { sorting },
    manualPagination: true,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading || isDomainLoading) return <CostTrackerSkeletonLoader />;
  if (error) return <div>Error: {error.message}</div>;
  if (costtracker.length === 0) {
    return <Empty dataName="Cost Tracker" />;
  }

  return (
    <>
      <CostTrackerControls>
        <AddCostTracker
          costtracker={costtracker}
          title="Add New Cost Tracker"
        />
        {selectedRows.length > 0 && (
          <Modal>
            <Modal.Open opens="delete">
              <Button $variation="danger" disabled={isDeleting}>
                Delete Selected ({selectedRows.length})
              </Button>
            </Modal.Open>
            <Modal.Window name="delete">
              <ConfirmDelete
                fieldName={`${selectedRows.length} Cost Tracker(s)`}
                disabled={isDeleting}
                onConfirm={handleDeleteSelected}
              />
            </Modal.Window>
          </Modal>
        )}
      </CostTrackerControls>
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
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
              </Tr>
            ))}
          </TableContainerBody>
        </Table>
      </TableContainer>
      <Pagination count={totalCount} pageSize={PAGE_SIZE_REPORTS} />
    </>
  );
}

export default CostTrackerTable;
