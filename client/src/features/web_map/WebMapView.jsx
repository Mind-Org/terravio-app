import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-layer-list";
import "@arcgis/map-components/components/arcgis-home";
import "@arcgis/map-components/components/arcgis-legend";
import "@arcgis/map-components/components/arcgis-zoom";
import "@arcgis/map-components/components/arcgis-bookmarks";
import "@esri/calcite-components";
import styled from "styled-components";
import { useMapData } from "./useMapData";
import { useEffect, useState } from "react";
import { useArcgisToken } from "../../services/useArcgisToken";

const StyledArcgisMap = styled("arcgis-embedded-map")`
  display: block;
  height: 100vh;
  width: 100%;
`;

function WebMapView() {
  useArcgisToken(); // to ensure the token is registered before the ArcGIS map web component loads any secure resources.
  const { isLoading, webMaps, error } = useMapData();
  const [selectedMapId, setSelectedMapId] = useState(null);

  // Set default map ID if available
  useEffect(() => {
    if (!selectedMapId && webMaps.length > 0) {
      setSelectedMapId(webMaps[0].id);
    }
  }, [webMaps, selectedMapId]);

  if (error) {
    return <p>Error loading web maps.</p>;
  }

  return (
    <>
      {isLoading ? (
        <div>Loading map...</div>
      ) : webMaps.length === 0 ? (
        <div>No web maps available.</div>
      ) : (
        <>
          <StyledArcgisMap
            item-id={selectedMapId}
            heading-enabled
            information-enabled
            bookmarks-enabled
            legend-enabled
            theme="light"
            scale
            share-enabled
          ></StyledArcgisMap>
        </>
      )}
    </>
  );
}

export default WebMapView;
