import CostTrackerLoginForm from "../pages/CostTrackerLoginForm";

function CostTrackerProtectedRoute({ children }) {
  const usersAuth = JSON.parse(localStorage.getItem("usersAuthCT"));

  if (!usersAuth) {
    return <CostTrackerLoginForm />;
  }

  return children;
}

export default CostTrackerProtectedRoute;
