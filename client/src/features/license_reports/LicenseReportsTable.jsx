import { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import styled from "styled-components";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useLicenseReports } from "./useLicenseReports";
import { useDomainMappings } from "../../services/useDomainMap";
import { Link, useSearchParams } from "react-router-dom";
import Pagination from "../../ui/Pagination";
import { AiOutlineFilePdf } from "react-icons/ai";
import { FaFileCsv } from "react-icons/fa6";
import { formatDateVM, getNextWorkingDaysRange } from "../../utils/helpers";
import { getLicenseReportData } from "../../services/apiRequests_license_report";
import LicenseReportSkeletonLoader from "./LicenseReportSkeletonLoader";
import { PAGE_SIZE_REPORTS } from "../../utils/constants";
import {
  Button,
  ControlContainer,
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";
import Empty from "../../ui/Empty";

const StyledLink = styled(Link)`
  color: ${(props) =>
    props.$clickable ? "var(--color-blue-700)" : "var(--color-grey-400)"};
  text-decoration: ${(props) => (props.$clickable ? "underline" : "none")};
`;

function LicenseReportsTable() {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const [sorting, setSorting] = useState([
    { id: "license_validate_to", desc: false },
  ]);
  const [allExportData, setAllExportData] = useState([]);

  const sortDirection = sorting[0]?.desc ? "desc" : "asc";
  const { isLoading, licenses, totalLicenseCount } = useLicenseReports({
    page: currentPage,
    sortDirection,
  });

  const { domainMappings, isLoading: isDomainLoading } = useDomainMappings(3);

  const fetchAllExportData = useCallback(async () => {
    const { start, end } = getNextWorkingDaysRange();
    const { licenseObjects } = await getLicenseReportData({
      page: 1,
      limit: 1000,
      sortDirection,
      startDate: start.toISOString(),
      endDate: end.toISOString(),
    });
    setAllExportData(licenseObjects);
  }, [sortDirection]);

  useEffect(() => {
    fetchAllExportData();
  }, [fetchAllExportData]);

  const columns = useMemo(() => {
    const statusMapping = domainMappings["license_status"] || {};
    return [
      {
        header: "License Number",
        accessorKey: "mrl_license_no",
        cell: ({ getValue }) => getValue() || "N/A",
      },
      {
        header: "Job Pack ID",
        accessorKey: "job_pack_id",
        cell: ({ getValue }) => {
          const jobPackId = getValue();
          // Only render as a link if jobPackId exists and is not "N/A"
          if (jobPackId && jobPackId !== "N/A") {
            return (
              <StyledLink
                to={`/civils?job_pack_id=${jobPackId}`}
                $clickable={true}
              >
                {jobPackId}
              </StyledLink>
            );
          }
          return "N/A"; // Plain text for null or "N/A"
        },
      },
      {
        header: "License Status",
        accessorKey: "license_status",
        cell: ({ getValue }) =>
          statusMapping[getValue()] || getValue() || "N/A",
      },
      {
        header: "Expiration Date",
        accessorKey: "license_validate_to",
        cell: ({ row }) =>
          row.original.rawLicenseValidateTo
            ? formatDateVM(row.original.rawLicenseValidateTo)
            : "N/A",
        sortType: (rowA, rowB) =>
          new Date(rowA.original.rawLicenseValidateTo) -
          new Date(rowB.original.rawLicenseValidateTo),
      },
      {
        header: "Notes",
        accessorKey: "license_notes",
      },
    ];
  }, [domainMappings]);

  const table = useReactTable({
    data: licenses || [],
    columns,
    state: { sorting },
    manualPagination: true,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const getDynamicFilename = (extension) => {
    const now = new Date();
    const dateStr = now
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
      .replace(/\//g, "-");
    const timeStr = now.toTimeString().slice(0, 5).replace(":", "");
    return `license_expiration_report_${dateStr}-${timeStr}.${extension}`;
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    const statusMapping = domainMappings["license_status"] || {};

    doc.setFontSize(16);
    doc.text("License Reports Due to Expire Within 10 Days", 14, 20); // Updated title

    autoTable(doc, {
      startY: 30,
      head: [columns.map((col) => col.header)],
      body: allExportData.map((row) =>
        columns.map((col) => {
          if (col.accessorKey === "license_validate_to") {
            return row.rawLicenseValidateTo
              ? new Date(row.rawLicenseValidateTo).toLocaleDateString()
              : "N/A";
          }
          if (col.accessorKey === "license_status") {
            return (
              statusMapping[row[col.accessorKey]] ||
              row[col.accessorKey] ||
              "N/A"
            );
          }
          return row[col.accessorKey] || "N/A";
        })
      ),
    });

    doc.save(getDynamicFilename("pdf"));
  };

  const csvData = allExportData.map((row) => {
    const statusMapping = domainMappings["license_status"] || {};
    return {
      mrl_license_no: row.mrl_license_no || "N/A",
      job_pack_id: row.job_pack_id || "N/A",
      license_status:
        statusMapping[row.license_status] || row.license_status || "N/A",
      license_validate_to: row.rawLicenseValidateTo
        ? new Date(row.rawLicenseValidateTo).toLocaleDateString()
        : "N/A",
      license_notes: row.license_notes || "N/A",
    };
  });

  // Placeholder loading skeleton rows
  if (isLoading || isDomainLoading) return <LicenseReportSkeletonLoader />;

  return (
    <>
      {licenses.length > 0 ? (
        <TableContainer>
          <ControlContainer>
            <Button title="Export to CSV">
              <CSVLink
                data={csvData}
                headers={columns.map((col) => ({
                  label: col.header,
                  key: col.accessorKey,
                }))}
                filename={getDynamicFilename("csv")}
              >
                <FaFileCsv /> <span>Export to CSV</span>
              </CSVLink>
            </Button>
            <Button
              onClick={exportToPDF}
              title="Export to PDF"
              disabled={allExportData.length === 0}
            >
              <AiOutlineFilePdf /> <span>Export to PDF</span>
            </Button>
          </ControlContainer>
          <Pagination count={totalLicenseCount} pageSize={PAGE_SIZE_REPORTS} />
          <Table type="tbl-report">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Th
                      type="th-license-report"
                      key={header.id}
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
                </tr>
              ))}
            </thead>
            <TableContainerBody>
              {table.getRowModel().rows.map((row) => (
                <Tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <Td type="td-license-report" key={cell.id}>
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
      ) : (
        <Empty dataName="License Expiration" />
      )}
    </>
  );
}

export default LicenseReportsTable;
