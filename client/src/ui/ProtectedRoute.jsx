import { Navigate, useLocation } from "react-router-dom";
import {
  isAuthenticated,
  getToken,
  refreshToken,
} from "../services/arcgisAuth";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import LoadingContainer, { LoadingText } from "./LoadingSpinner";

function ProtectedRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      let token = getToken();

      if (!token) {
        const tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
        if (tokenData?.refresh_token) {
          const now = Date.now();
          const arcgisExpiration =
            tokenData.createdAt + tokenData.expires_in * 1000;
          if (now < arcgisExpiration) {
            try {
              await refreshToken(tokenData.refresh_token);
              token = getToken();
            } catch (error) {
              console.error("Token refresh failed in ProtectedRoute:", error);
            }
          }
        }
      }

      const isAuth = !!token && isAuthenticated();
      setAuthenticated(isAuth);
      setChecking(false);

      if (isAuth && !["/login", "/callback"].includes(location.pathname)) {
        const lastVisitedUrl =
          location.pathname + location.search + location.hash;
        localStorage.setItem("last_visited_url", lastVisitedUrl);
      }
    };

    checkAuth();

    // Periodically check token expiration
    const interval = setInterval(() => {
      if (!isAuthenticated()) {
        setAuthenticated(false);
        setChecking(false);
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [location]);

  if (checking) {
    return (
      <LoadingContainer>
        <Spinner />
        <LoadingText>Verifying authentication...</LoadingText>
      </LoadingContainer>
    );
  }

  if (!authenticated) {
    console.log(
      "Not authenticated, redirecting to /login from:",
      location.pathname + location.search + location.hash
    );
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname + location.search + location.hash }}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
