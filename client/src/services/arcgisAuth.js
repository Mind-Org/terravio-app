import axios from "axios";
import config from "../config";
import { VALID_ROUTES } from "../utils/constants";

// Variables to track user activity
let inactivityTimer;
let countdownInterval;
let warningTimer;
let arcgisExpirationCountdownInterval; // variable for ArcGIS token countdown
const INACTIVITY_TIMEOUT = 15 * 60 * 1000; // 15 minutes
const WARNING_TIMEOUT = 10 * 60 * 1000; // 10 minutes before countdown
const COUNTDOWN_DURATION = INACTIVITY_TIMEOUT - WARNING_TIMEOUT; // 5 minutes countdown

const MIN_INACTIVITY_TIMEOUT = INACTIVITY_TIMEOUT / 60000;
const MIN_WARNING_TIMEOUT = WARNING_TIMEOUT / 60000;

const resetAllTimers = () => {
  if (inactivityTimer) clearTimeout(inactivityTimer);
  if (warningTimer) clearTimeout(warningTimer);
  if (countdownInterval) clearInterval(countdownInterval);
  if (arcgisExpirationCountdownInterval)
    clearInterval(arcgisExpirationCountdownInterval); // Clear ArcGIS countdown

  const tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
  if (!tokenData) return;

  // Update inactivity expiration
  tokenData.inactivityExpiration = Date.now() + INACTIVITY_TIMEOUT;
  localStorage.setItem("arcgis_token", JSON.stringify(tokenData));

  warningTimer = setTimeout(() => {
    console.log(
      `No activity for ${MIN_WARNING_TIMEOUT} minutes. Starting inactivity countdown...`
    );
    startCountdown();
  }, WARNING_TIMEOUT);

  inactivityTimer = setTimeout(() => {
    console.log(
      `No activity for ${MIN_INACTIVITY_TIMEOUT} minutes. Checking token...`
    );
    checkTokenExpiration();
  }, INACTIVITY_TIMEOUT);

  // Start ArcGIS token expiration countdown
  startArcGISExpirationCountdown(tokenData); // New call to start ArcGIS countdown
};

// Countdown for inactivity
const startCountdown = () => {
  let secondsRemaining = COUNTDOWN_DURATION / 1000;
  countdownInterval = setInterval(() => {
    console.log(`Inactivity token expiring in: ${secondsRemaining} seconds`);
    secondsRemaining--;
    if (secondsRemaining < 0) clearInterval(countdownInterval);
  }, 1000);
};

// New function for ArcGIS token expiration countdown
const startArcGISExpirationCountdown = (tokenData) => {
  const now = Date.now();
  const arcgisExpiration = tokenData.createdAt + tokenData.expires_in * 1000;
  let secondsRemaining = Math.floor((arcgisExpiration - now) / 1000);

  if (secondsRemaining <= 0) {
    console.log("ArcGIS token already expired.");
    return;
  }

  arcgisExpirationCountdownInterval = setInterval(() => {
    //console.log(`ArcGIS token expiring in: ${secondsRemaining} seconds`);
    secondsRemaining--;
    if (secondsRemaining < 0) {
      clearInterval(arcgisExpirationCountdownInterval);
      console.log("ArcGIS token has expired.");
    }
  }, 1000);
};

const checkTokenExpiration = async () => {
  const tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
  if (!tokenData) {
    logout();
    return;
  }
  const now = Date.now();
  // ArcGIS token expiration (expires_in is in seconds, convert to ms)
  const arcgisExpiration = tokenData.createdAt + tokenData.expires_in * 1000;
  const inactivityExpiration = tokenData.inactivityExpiration;

  console.log("Token Details:", {
    ArcGISExpiration: new Date(arcgisExpiration),
    InactivityExpiration: new Date(inactivityExpiration),
    CurrentTime: new Date(now),
  });

  if (now >= arcgisExpiration || now >= inactivityExpiration) {
    if (tokenData.refresh_token && now < arcgisExpiration) {
      // Only attempt refresh if ArcGIS token hasn't expired
      try {
        await refreshToken(tokenData.refresh_token);
        return; // Token refreshed, no need to logout
      } catch {
        console.error("Token refresh failed");
        logout();
      }
    } else {
      console.log("Token expired or no refresh token available");
      logout();
    }
  }
};

const handleStorageChange = (event) => {
  if (event.key === "arcgis_token" && event.newValue === null) {
    console.log("Token removed in another tab, logging out...");
    logout();
  } else if (event.key === "arcgis_token" && event.newValue) {
    // Optional: Reset timers if token is updated (e.g., refreshed) in another tab
    try {
      const tokenData = JSON.parse(event.newValue);
      if (tokenData.access_token) {
        resetAllTimers();
      }
    } catch (error) {
      console.error("Error parsing token from storage event:", error);
    }
  }
};

const setupActivityListeners = () => {
  if (typeof window !== "undefined") {
    ["mousedown", "mousemove", "keypress", "scroll", "touchstart"].forEach(
      (event) => {
        window.addEventListener(event, resetAllTimers, true);
      }
    );

    // Add storage event listener for multi-tab synchronization
    window.addEventListener("storage", handleStorageChange);

    // Check token on page load and handle redirect if authenticated
    const tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
    if (tokenData) {
      checkTokenExpiration().then(() => {
        if (isAuthenticated()) {
          const currentPath = window.location.pathname;
          if (currentPath === "/" || currentPath === "/login") {
            let lastVisitedUrl =
              localStorage.getItem("last_visited_url") || "/dashboard";
            const urlParts = lastVisitedUrl.split(/[?#]/);
            const pathname = urlParts[0];
            const isValidRoute = VALID_ROUTES.some((route) =>
              pathname.startsWith(route)
            );
            if (!isValidRoute) {
              console.warn(
                `Invalid last_visited_url: ${lastVisitedUrl}, defaulting to /dashboard`
              );
              lastVisitedUrl = "/dashboard";
            }
            console.log(
              `User is authenticated, redirecting to ${lastVisitedUrl}`
            );
            window.location.href = lastVisitedUrl;
          }
        }
      });
      resetAllTimers();
    }
  }
};
setupActivityListeners();

export const refreshToken = async (refreshTokenStr) => {
  try {
    const refreshRequestBody = new URLSearchParams();
    refreshRequestBody.append("client_id", config.ARCGIS_CLIENT_ID);
    refreshRequestBody.append("client_secret", config.ARCGIS_CLIENT_SECRET);
    refreshRequestBody.append("grant_type", "refresh_token");
    refreshRequestBody.append("refresh_token", refreshTokenStr);

    const response = await axios.post(
      config.ARCGIS_TOKEN_URL,
      refreshRequestBody,
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    if (response.data && response.data.access_token) {
      const tokenData = {
        ...response.data,
        createdAt: Date.now(),
        inactivityExpiration: Date.now() + INACTIVITY_TIMEOUT,
      };
      localStorage.setItem("arcgis_token", JSON.stringify(tokenData));
      console.log("Token refreshed.");
      resetAllTimers(); // This will start the ArcGIS countdown
      return tokenData;
    } else {
      throw new Error("No access token received during refresh");
    }
  } catch (error) {
    console.error("Token refresh failed:", error);
    const errorMessage = error.response?.data?.error || error.message;
    if (errorMessage.includes("invalid_grant")) {
      console.warn("Refresh token expired or invalid");
    }
    logout();
    throw new Error(errorMessage);
  }
};

// automatic log-out from the
export const logout = () => {
  console.log(
    `Logging out due to inactivity (${MIN_INACTIVITY_TIMEOUT} min) or ArcGIS token expiration`
  );
  clearTimeout(inactivityTimer);
  clearTimeout(warningTimer);
  clearInterval(countdownInterval);
  clearInterval(arcgisExpirationCountdownInterval); // Clear ArcGIS countdown
  localStorage.removeItem("arcgis_token");
  sessionStorage.clear();
  // Redirect to login page
  window.location.href = "/login";
};

// manual logout from header menu
export const manualLogout = () => {
  console.log("Manual logout triggered...");
  clearTimeout(inactivityTimer);
  clearTimeout(warningTimer);
  clearInterval(countdownInterval);
  clearInterval(arcgisExpirationCountdownInterval); // Clear ArcGIS countdown
  localStorage.removeItem("arcgis_token");
  localStorage.removeItem("last_visited_url");
  sessionStorage.clear();
  window.location.href = "/login";
};

// Initialize auth flow and generate the authorization URL
export const initializeAuthFlow = () => {
  // Generate random state for CSRF protection
  const state = "auth";

  // Store state in session storage for verification later
  sessionStorage.setItem("arcgis_auth_state", state);

  // Create the authorization URL with required parameters
  const authUrl = new URL(config.ARCGIS_AUTH_URL);
  authUrl.searchParams.append("client_id", config.ARCGIS_CLIENT_ID);
  authUrl.searchParams.append("response_type", "code");
  authUrl.searchParams.append("redirect_uri", config.ARCGIS_REDIRECT_URI);
  authUrl.searchParams.append("state", state);

  return authUrl.toString();
};

// Handle the callback from ArcGIS OAuth server
export const handleAuthCallback = async (authCode) => {
  try {
    const tokenRequestBody = new URLSearchParams();
    tokenRequestBody.append("client_id", config.ARCGIS_CLIENT_ID);
    tokenRequestBody.append("client_secret", config.ARCGIS_CLIENT_SECRET);
    tokenRequestBody.append("grant_type", "authorization_code");
    tokenRequestBody.append("code", authCode);
    tokenRequestBody.append("redirect_uri", config.ARCGIS_REDIRECT_URI);

    const response = await axios.post(
      config.ARCGIS_TOKEN_URL,
      tokenRequestBody,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    if (response.data && response.data.access_token) {
      const tokenData = {
        ...response.data,
        createdAt: Date.now(), // Store token creation time
        //expires_in: 10, // 10 seconds
        inactivityExpiration: Date.now() + INACTIVITY_TIMEOUT,
      };
      localStorage.setItem("arcgis_token", JSON.stringify(tokenData));

      console.log(
        `Token expires if inactive for ${MIN_INACTIVITY_TIMEOUT} minutes or ArcGIS token expires in ${
          response.data.expires_in / 60
        } minutes.`
      );
      resetAllTimers(); // This will start the ArcGIS countdown
      return tokenData;
    } else {
      throw new Error("No access token received");
    }
  } catch (error) {
    console.error("Token exchange failed:", error);
    throw new Error(
      error.response?.data?.error ||
        "Failed to exchange authorization code for token"
    );
  }
};

// Get the stored token
export const getToken = () => {
  try {
    const tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
    if (!tokenData) {
      console.log("No token found in localStorage");
      logout();
      return null;
    }

    const now = Date.now();
    const arcgisExpiration = tokenData.createdAt + tokenData.expires_in * 1000;

    if (now >= arcgisExpiration || now >= tokenData.inactivityExpiration) {
      console.warn("Token expired:", {
        ArcGISExpiration: new Date(arcgisExpiration).toUTCString(),
        InactivityExpiration: new Date(
          tokenData.inactivityExpiration
        ).toUTCString(),
        CurrentTime: new Date(now).toUTCString(),
      });
      logout();
      return null;
    }

    resetAllTimers(); // This will restart the ArcGIS countdown
    return tokenData.access_token;
  } catch (error) {
    console.error("Error getting token:", error);
    logout();
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  try {
    const tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
    if (!tokenData) {
      logout();
      return false;
    }

    const now = Date.now();
    const arcgisExpiration = tokenData.createdAt + tokenData.expires_in * 1000;

    if (now >= arcgisExpiration || now >= tokenData.inactivityExpiration) {
      console.warn("Token expired. Logging out...");
      logout();
      return false;
    }

    resetAllTimers(); // This will restart the ArcGIS countdown
    return true;
  } catch (error) {
    console.error("Error checking authentication:", error);
    logout();
    return false;
  }
};

export const fetchUserInfo = async (
  setUserInfo,
  setLoading = () => {},
  navigate = () => {}
) => {
  try {
    let tokenData = JSON.parse(localStorage.getItem("arcgis_token"));
    if (!tokenData) {
      throw new Error("No token found");
    }

    const now = Date.now();
    const arcgisExpiration = tokenData.createdAt + tokenData.expires_in * 1000;

    if (now >= arcgisExpiration || now >= tokenData.inactivityExpiration) {
      if (tokenData.refresh_token && now < arcgisExpiration) {
        console.log("Token expired, attempting to refresh...");
        tokenData = await refreshToken(tokenData.refresh_token);
        if (!tokenData) {
          throw new Error("Token refresh failed.");
        }
      } else {
        throw new Error("Token expired and no refresh token available.");
      }
    }

    const response = await axios.get(`${config.ARCGIS_COMMUNITY_URL}/self`, {
      params: { token: tokenData.access_token, f: "json" },
    });

    if (response.data.error) {
      throw new Error(response.data.error.message);
    }

    setUserInfo(response.data);
    resetAllTimers(); // This will restart the ArcGIS countdown
  } catch (error) {
    console.error("Error fetching user info:", error);
    logout();
    navigate("/login", {
      state: { error: error.message || "Session expired. Please login again." },
      replace: true,
    });
  } finally {
    setLoading(false);
  }
};

// Get avatar URL for user
export const getAvatarUrl = (userInfo) => {
  if (!userInfo) {
    console.warn("No user info provided to getAvatarUrl");
    return "default-user.png";
  }

  if (userInfo.thumbnail) {
    const token = getToken();
    if (!token) {
      return "default-user.png";
    }
    return `${config.ARCGIS_COMMUNITY_URL}/users/${userInfo.username}/info/${userInfo.thumbnail}?token=${token}`;
  }

  return "default-user.png";
};

export async function ensureAuthenticated(token, fnName) {
  if (!token) {
    console.warn(`No valid token for ${fnName}, redirecting to login...`);
    logout();
    return null;
  }
  return token;
}
