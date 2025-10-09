import {
  ControlContainer,
  SkeletonButton,
  SkeletonPagination,
  SkeletonRect,
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";

const LicenseReportSkeletonLoader = () => {
  return (
    <TableContainer>
      {/* Export Buttons */}
      <ControlContainer>
        <SkeletonButton width="120px" height="25px" />
        <SkeletonButton width="120px" height="25px" />
      </ControlContainer>

      {/* Pagination Skeleton */}
      <SkeletonPagination>
        <SkeletonRect width="100%" height="24px" />
      </SkeletonPagination>

      {/* Table Skeleton */}
      <Table type="tbl-license-report">
        <thead>
          <tr>
            {/* 5 Columns as per Th */}
            {Array.from({ length: 5 }).map((_, index) => (
              <Th type="th-license-report" key={index}>
                <SkeletonRect width="80%" height="20px" />
              </Th>
            ))}
          </tr>
        </thead>
        <TableContainerBody>
          {/* Rows for placeholders */}
          {Array.from({ length: 10 }).map((_, rowIndex) => (
            <Tr key={rowIndex}>
              {Array.from({ length: 5 }).map((_, cellIndex) => (
                <Td key={cellIndex} type="td-license-report">
                  <SkeletonRect width="90%" height="20px" />
                </Td>
              ))}
            </Tr>
          ))}
        </TableContainerBody>
      </Table>
    </TableContainer>
  );
};

export default LicenseReportSkeletonLoader;
