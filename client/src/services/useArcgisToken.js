import { useEffect } from "react";
import IdentityManager from "@arcgis/core/identity/IdentityManager";
import ServerInfo from "@arcgis/core/identity/ServerInfo";
import { getToken } from "./arcgisAuth";
import config from "../config";

// ensures your ArcGIS token is registered with the ArcGIS JS API’s IdentityManager
export function useArcgisToken() {
  useEffect(() => {
    const token = getToken();

    if (!token || typeof token !== "string" || !config.AGOL_PORTAL_URL) {
      console.error("Token or portal URL is invalid!");
      return;
    }

    // Register server info for /sharing/rest
    const serverInfo = new ServerInfo({
      server: `${config.AGOL_PORTAL_URL}/sharing/rest`,
      tokenServiceUrl: config.ARCGIS_TOKEN_URL,
    });
    IdentityManager.registerServers([serverInfo]);

    IdentityManager.registerToken({
      server: config.AGOL_PORTAL_URL,
      token: token,
      expires: Date.now() + 60 * 60 * 1000,
    });
  }, []);
}
