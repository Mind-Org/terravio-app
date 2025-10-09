import Heading from "../ui/Heading";
import Row from "../ui/Row";
import DashboardLayout from "../features/dashboard/DashboardLayout";
import { useEffect } from "react";
import config from "../config";

function Dashboard() {
  // Log environment configuration on component mount
  useEffect(() => {
    console.log("Dashboard Environment Configuration:", {
      baseUrl: config.AGOL_BASE_URL,
      redirectUri: config.ARCGIS_REDIRECT_URI,
      isDevelopment: config.isDevelopment,
      isProduction: config.isProduction,
      mode: config.mode,
    });
  }, []);
  return (
    <>
      <Row type="horizontal">
        <Heading as="h2">Civils pack progress – Dashboard</Heading>
        {/* <DashboardFilter /> */}
      </Row>
      <DashboardLayout />
    </>
  );
}

export default Dashboard;
