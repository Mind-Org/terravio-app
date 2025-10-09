import {
  ReportContainer,
  SkeletonRect,
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";

const CostTrackerReportSkeletonLoader = () => {
  return (
    <ReportContainer>
      <TableContainer>
        {/* Table Skeleton */}
        <Table type="tbl-report">
          <thead>
            <Tr>
              {/* 5 Columns as per Th */}
              {Array.from({ length: 2 }).map((_, index) => (
                <Th type="th-license-report" key={index}>
                  <SkeletonRect width="80%" height="20px" />
                </Th>
              ))}
            </Tr>
          </thead>
          <TableContainerBody>
            {/* Rows for placeholders */}
            {Array.from({ length: 5 }).map((_, rowIndex) => (
              <Tr key={rowIndex}>
                {Array.from({ length: 2 }).map((_, cellIndex) => (
                  <Td key={cellIndex} type="td-license-report">
                    <SkeletonRect width="90%" height="20px" />
                  </Td>
                ))}
              </Tr>
            ))}
          </TableContainerBody>
        </Table>
      </TableContainer>
    </ReportContainer>
  );
};

export default CostTrackerReportSkeletonLoader;
