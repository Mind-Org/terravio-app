import {
  SkeletonRect,
  Table,
  TableContainer,
  TableContainerBody,
  Td,
  Th,
  Tr,
} from "../../styles/ReportStyles";

const CostTrackerTableSkeletonLoaderForSurveyForm = () => {
  return (
    <TableContainer>
      {/* Table Skeleton */}
      <Table type="tbl-cost-tracker-for-survey-form">
        <thead>
          <Tr>
            {Array.from({ length: 6 }).map((_, index) => (
              <Th type="th-cost-tracker" key={index}>
                <SkeletonRect width="80%" height="20px" />
              </Th>
            ))}
          </Tr>
        </thead>
        <TableContainerBody>
          {/* Rows placeholders */}
          {Array.from({ length: 3 }).map((_, rowIndex) => (
            <Tr key={rowIndex}>
              {Array.from({ length: 6 }).map((_, cellIndex) => (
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

export default CostTrackerTableSkeletonLoaderForSurveyForm;
