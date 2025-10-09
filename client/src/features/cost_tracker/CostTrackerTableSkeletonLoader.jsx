import {
  SkeletonPagination,
  SkeletonRect,
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";

const CostTrackerTableSkeletonLoader = () => {
  return (
    <TableContainer>
      {/* Pagination Skeleton */}
      <SkeletonPagination>
        <SkeletonRect width="100%" height="24px" />
      </SkeletonPagination>

      {/* Table Skeleton */}
      <Table type="tbl-cost-tracker">
        <thead>
          <Tr>
            {Array.from({ length: 11 }).map((_, index) => (
              <Th type="th-cost-tracker" key={index}>
                <SkeletonRect width="80%" height="20px" />
              </Th>
            ))}
          </Tr>
        </thead>
        <TableContainerBody>
          {/* Rows placeholders */}
          {Array.from({ length: 20 }).map((_, rowIndex) => (
            <Tr key={rowIndex}>
              {Array.from({ length: 11 }).map((_, cellIndex) => (
                <Td key={cellIndex} type="td-cost-tracker">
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

export default CostTrackerTableSkeletonLoader;
