import styled from "styled-components";
import { shimmer } from "../../styles/GlobalStyles";
import ShimmerLoader from "../../ui/ShimmerLoader";

const StyledDashboardSkeleton = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto auto;
  gap: 1rem;
  margin-bottom: 1rem;

  /* Responsive adjustments */
  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr); /* 3 columns for medium screens */
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr); /* 2 columns for small screens */
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr; /* 1 column for extra small screens */
  }
`;

const JobPackStat = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2rem;
  gap: 20px;

  height: 98px;
  background: linear-gradient(
    90deg,
    var(--color-grey-400) 25%,
    var(--color-grey-100) 50%,
    var(--color-grey-400) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;

  margin-bottom: 20px;
`;

function DashboardSkeleton() {
  return (
    <>
      <JobPackStat>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20rem",
            height: "70px",
          }}
        ></div>
      </JobPackStat>
      <StyledDashboardSkeleton>
        {[...Array(16)].map((_, index) => (
          <ShimmerLoader key={index} height="98px" />
        ))}
      </StyledDashboardSkeleton>
    </>
  );
}

export default DashboardSkeleton;
