import styled from "styled-components";
import Stats from "./Stats";
import DashboardSkeleton from "./DashboardSkeleton";
import { useCivilsStatus } from "./useCivilsStatus";
import { PowerBI_MainDashboard_URL } from "../../utils/constants";

const StyledDashboardLayout = styled.div`
  display: grid;
  /* grid-template-columns: repeat(4, 1fr); */
  grid-template-rows: auto auto;
  gap: 1rem;
`;

function DashboardLayout() {
  const { civilsStatus, isLoading } = useCivilsStatus();

  if (isLoading) return <DashboardSkeleton />;

  return (
    <>
      <StyledDashboardLayout>
        {/* <Heading as="h3">Civils Job Pack Main Dashboard</Heading> */}
        <iframe
          title="VMK_Civils_Main_Dashboard"
          width="100%"
          height="100%"
          src={PowerBI_MainDashboard_URL}
          allowFullScreen
          style={{ minHeight: "100vh", border: "none" }}
        ></iframe>
        <hr />
        <Stats civilsStatus={civilsStatus} />
      </StyledDashboardLayout>
    </>
  );
}

export default DashboardLayout;
