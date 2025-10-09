import { useEffect, useState } from "react";
import Button from "../../ui/Button";
import { useLocation } from "react-router-dom";
import Form from "../../ui/Form";
import FormRowVertical from "../../ui/FormRowVertical";
import SpinnerMini from "../../ui/SpinnerMini";
import { initializeAuthFlow } from "../../services/arcgisAuth";
import config from "../../config";

function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const location = useLocation();

  // Log environment configuration on component mount
  useEffect(() => {
    console.log("LoginForm Environment Configuration:", {
      baseUrl: config.AGOL_BASE_URL,
      redirectUri: config.ARCGIS_REDIRECT_URI,
      isDevelopment: config.isDevelopment,
      isProduction: config.isProduction,
      mode: config.mode,
    });
  }, []);

  // Check for error in URL parameters or location state
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const urlError = searchParams.get("error");

    if (urlError) {
      setError(decodeURIComponent(urlError));
    } else if (location.state?.error) {
      setError(location.state.error);
    }

    // Log the intended URL from state
    if (location.state?.from)
      console.log("Intended URL after login:", location.state.from);
  }, [location]);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Log client ID and redirect URI before authentication
      console.log("Authentication Details:", {
        clientId: config.ARCGIS_CLIENT_ID,
        redirectUri: config.ARCGIS_REDIRECT_URI,
      });

      // Initialize the auth flow and get the authorization URL
      const authUrl = await initializeAuthFlow();

      // Redirect to ArcGIS login page
      window.location.href = authUrl;
    } catch (error) {
      console.error("Authentication initialization failed:", error);
      setError(error.message || "Failed to initialize authentication");
      setIsLoading(false);
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      {error && (
        <FormRowVertical>
          <div style={{ color: "red", marginBottom: "1rem" }}>
            Error: {error}
          </div>
        </FormRowVertical>
      )}
      <FormRowVertical>
        <Button type="login-form" $size="large" disabled={isLoading}>
          {!isLoading ? "Login with your ArcGIS account" : <SpinnerMini />}
        </Button>
      </FormRowVertical>

      {/* Optional: Display environment information for debugging */}
      {config.isDevelopment && (
        <div
          style={{
            marginTop: "1rem",
            padding: "10px",
            backgroundColor: "var(--color-grey-100)",
            borderRadius: "5px",
          }}
        >
          <strong>Development Environment</strong>
          <p>Redirect URI: {config.ARCGIS_REDIRECT_URI}</p>
          <p>Client ID: {config.ARCGIS_CLIENT_ID.substring(0, 5)}...</p>
        </div>
      )}
    </Form>
  );
}

export default LoginForm;
