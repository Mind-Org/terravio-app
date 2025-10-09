import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import GlobalStyles from "./styles/GlobalStyles";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Account from "./pages/Account";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./ui/AppLayout";
import { Toaster } from "react-hot-toast";
import Civils from "./pages/Civils";
import FibreDuctTracker from "./features/civil_fibre_ducts/FibreDuctTracker";
import BlockagesTracker from "./features/civil_blockages/BlockagesTracker";
import ChambersTracker from "./features/civil_chambers/ChambersTracker";
import ProtectedRoute from "./ui/ProtectedRoute";
import AuthCallback from "./pages/AuthCallback";
import { DarkModeProvider } from "./context/DarkModeContext";
import LicenseReports from "./pages/LicenseReports";
import CostTracker from "./pages/CostTracker";
import CivilsSchedule from "./pages/CivilsSchedule";
import CostTrackerProtectedRoute from "./ui/CostTrackerProtectedRoute";
import WebMap from "./pages/WebMap";
import OpenMap from "./pages/OpenMap";
import SLD from "./pages/SLD";
import SLDNetworkDependency from "./features/sld/SLDNetworkDependency";

// React-query for data fetching and caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false, // Prevent refetch on tab focus
    },
  },
});

function App() {
  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <GlobalStyles />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            {/* ArcGIS OAuth Callback routes */}
            <Route path="/callback" element={<AuthCallback />} />
            {/* Protected routes */}
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="dashboard" />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="civils" element={<Civils />} />
              <Route
                path="fibre_ducts/:job_pack_id"
                element={<FibreDuctTracker />}
              />
              <Route
                path="blockages/:job_pack_id"
                element={<BlockagesTracker />}
              />
              <Route
                path="chambers/:job_pack_id"
                element={<ChambersTracker />}
              />
              <Route path="license_report" element={<LicenseReports />} />
              {/* <Route path="cost_tracker" element={<CostTracker />} /> */}
              <Route path="civils_schedule" element={<CivilsSchedule />} />
              <Route path="account" element={<Account />} />
              <Route path="users" element={<Users />} />
              <Route path="settings" element={<Settings />} />
              {/* Users route with JSON-based auth */}
              <Route
                path="cost_tracker"
                element={
                  <CostTrackerProtectedRoute>
                    <CostTracker />
                  </CostTrackerProtectedRoute>
                }
              />
              <Route path="map" element={<WebMap />} />
              <Route path="open_map" element={<OpenMap />} />
              <Route path="sld" element={<SLD />} />
              <Route path="sld/:GlobalID" element={<SLDNetworkDependency />} />
            </Route>

            {/* Default routes */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            success: {
              duration: 3000,
            },
            error: {
              duration: 5000,
            },
            style: {
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
              backgroundColor: "var(--color-grey-0)",
              color: "var(--color-grey-700)",
            },
          }}
        />
      </QueryClientProvider>
    </DarkModeProvider>
  );
}

export default App;
