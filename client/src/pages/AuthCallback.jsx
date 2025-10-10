import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { handleAuthCallback } from "../services/arcgisAuth";
import { useQueryClient } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import { VALID_ROUTES } from "../utils/constants";

function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("Processing authentication...");
  const queryClient = useQueryClient();

  useEffect(() => {
    async function processAuth() {
      try {
        const searchParams = new URLSearchParams(location.search);
        const authCode = searchParams.get("code");
        const errorParam = searchParams.get("error");
        const errorDescription = searchParams.get("error_description");

        // Handle error from OAuth provider
        if (errorParam) {
          throw new Error(errorDescription || errorParam);
        }

        // Validate auth code
        if (!authCode) {
          throw new Error("Authorization code missing");
        }

        // Clear state from session storage
        sessionStorage.removeItem("arcgis_auth_state");

        setStatus("Exchanging authorization code for token...");

        // Exchange code for token
        const tokenData = await handleAuthCallback(authCode);

        if (!tokenData || !tokenData.access_token) {
          throw new Error("Failed to retrieve access token");
        }

        console.log("Token retrieved successfully");

        // Invalidate ALL queries to force re-fetch on all pages
        queryClient.invalidateQueries(); // Remove specific key to invalidate everything

        setStatus("Authentication successful! Redirecting...");

        // Retrieve the last visited URL from localStorage
        let lastVisitedUrl =
          localStorage.getItem("last_visited_url") || "/dashboard";

        // Extract the pathname (excluding query parameters and hash) for validation
        const urlParts = lastVisitedUrl.split(/[?#]/); // Split on ? or # to get pathname
        const pathname = urlParts[0]; // Get pathname (e.g., /chambers/144-PIA007-ID1)

        // Validate if the pathname starts with a valid route
        const isValidRoute = VALID_ROUTES.some((route) =>
          pathname.startsWith(route)
        );

        if (!isValidRoute) {
          console.warn(
            `Invalid last_visited_url: ${lastVisitedUrl}, defaulting to /dashboard`
          );
          lastVisitedUrl = "/dashboard";
        }

        setTimeout(() => {
          navigate(lastVisitedUrl, { replace: true });
        }, 1000);
      } catch (err) {
        console.error("Authentication error:", err);
        setError(err.message || "Authentication failed");

        // Redirect to login with error
        setTimeout(() => {
          navigate("/login", {
            state: { error: err.message || "Authentication failed" },
            replace: true,
          });
        }, 3000);
      }
    }

    processAuth();
  }, [location, navigate, queryClient]);

  return (
    <PageWrapper>
      <Container>
        <h2>ArcGIS Authentication</h2>
        {!error ? (
          <>
            <Spinner />
            <StatusMessage>{status}</StatusMessage>
          </>
        ) : (
          <>
            <ErrorIcon>❌</ErrorIcon>
            <ErrorMessage>{error}</ErrorMessage>
            <RedirectMessage>Redirecting back to login page...</RedirectMessage>
          </>
        )}
      </Container>
    </PageWrapper>
  );
}

// Styled Components
const PageWrapper = styled.div`
  font-family: Arial, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;

  background-color: #2f5597;
  background-image: url("/terravio_bg2.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;
  z-index: 0;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(47, 85, 151, 0.5);
    z-index: -1;
  }
`;

const Container = styled.div`
  text-align: center;
  background-color: var(--color-grey-0);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 90%;
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  border: 4px solid var(--color-grey-100);
  border-top: 4px solid var(--color-blue-300);
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: ${spin} 1s linear infinite;
  margin: 20px auto;
`;

const StatusMessage = styled.p`
  color: var(--color-grey-700);
  margin-top: 20px;
`;

const ErrorMessage = styled.p`
  color: var(--color-red-700);
  margin-top: 20px;
  font-weight: bold;
`;

const RedirectMessage = styled.p`
  color: var(--color-grey-600);
  margin-top: 20px;
  font-size: 0.9rem;
`;

const ErrorIcon = styled.div`
  font-size: 3rem;
  color: var(--color-red-700);
  margin: 20px 0;
`;

export default AuthCallback;
