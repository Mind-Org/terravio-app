import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import LicenseReportSkeletonLoader from "./CivilScheduleTableSkeletonLoader";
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
import { useCivilScheduleFilters } from "./useCivilScheduleFilters";

function CivilScheduleTable() {
  const [sorting, setSorting] = useState([{ id: "civils_crew", desc: false }]);

  const { crews, totalCountVMKData, isLoading, error } =
    useCivilScheduleFilters();

  // Calculate total assigned jobs (excluding Unassigned)
  const totalAssignedJobs = useMemo(() => {
    return crews
      .filter((crew) => crew.civils_crew !== "Unassigned")
      .reduce((sum, item) => sum + (item.total_jobs || 0), 0);
  }, [crews]);

  // Calculate Unassigned jobs
  const unassignedJobs = useMemo(() => {
    return (totalCountVMKData?.count || 0) - totalAssignedJobs;
  }, [totalCountVMKData, totalAssignedJobs]);

  // Update crews data to set correct Unassigned total_jobs
  const updatedCrews = useMemo(() => {
    // Create a copy of crews
    let newCrews = [...crews];
    const unassignedIndex = newCrews.findIndex(
      (crew) => crew.civils_crew === "Unassigned"
    );

    if (unassignedIndex !== -1) {
      // Update existing Unassigned row
      newCrews[unassignedIndex] = {
        ...newCrews[unassignedIndex],
        total_jobs: unassignedJobs,
      };
    } else {
      // Add Unassigned row if not present
      newCrews.push({
        civils_crew: "Unassigned",
        total_jobs: unassignedJobs,
      });
    }

    return newCrews;
  }, [crews, unassignedJobs]);

  // Calculate total jobs across all crews (including updated Unassigned)
  const totalJobs = useMemo(() => {
    return updatedCrews.reduce((sum, item) => sum + (item.total_jobs || 0), 0);
  }, [updatedCrews]);

  const columns = useMemo(() => {
    return [
      {
        header: "Crew",
        accessorKey: "civils_crew",
        headerStyle: { width: "200px" },
        cellStyle: { width: "200px" },
        cell: ({ getValue }) => getValue() || "Unassigned",
      },
      {
        header: "Jobs",
        accessorKey: "total_jobs",
        headerStyle: { width: "20px" },
        cellStyle: { width: "20px" },
        cell: ({ getValue }) => getValue() || 0,
      },
    ];
  }, []);

  const table = useReactTable({
    data: updatedCrews || [],
    columns,
    state: { sorting },
    manualPagination: true,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading) return <LicenseReportSkeletonLoader />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ReportContainer>
      {updatedCrews.length > 0 ? (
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
                <Td style={{ width: "200px" }}>Total</Td>
                <Td style={{ width: "20px" }}>{totalJobs}</Td>
              </TotalRow>
            </TableContainerBody>
          </Table>
        </TableContainer>
      ) : (
        <Empty dataName="Civil Schedule" />
      )}
    </ReportContainer>
  );
}

export default CivilScheduleTable;
