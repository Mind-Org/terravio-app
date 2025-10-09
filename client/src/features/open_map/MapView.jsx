import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { MapWrapper, StyledPopupContent } from "./OpenMapStyle";
import { createColoredMarkerIcon, markerColors } from "./ColoredMarker";

function MapView({
  center,
  waypoints,
  startPoint,
  routePositions,
  handleMarkerDragEnd,
  mapRef,
}) {
  return (
    <MapWrapper>
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
        ref={mapRef}
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {startPoint && (
          <Marker
            position={[startPoint.lat, startPoint.lng]}
            icon={createColoredMarkerIcon("green", "S")}
            draggable={false}
            eventHandlers={{
              dragend: (event) => handleMarkerDragEnd(-1, event),
            }}
          >
            <Popup>
              <StyledPopupContent>
                {startPoint.job_pack_id_number}
                <br />
                {startPoint.address}
                <br />
                {`${startPoint.lat},${startPoint.lng}`}
              </StyledPopupContent>
            </Popup>
          </Marker>
        )}
        {waypoints.map((wp, index) => {
          const [lat, lng] = wp.coordinates.split(",").map(Number);
          if (isNaN(lat) || isNaN(lng)) return null;
          const color = markerColors[index % markerColors.length];
          const icon = createColoredMarkerIcon(color, index + 1);
          return (
            <Marker
              key={`${wp.job_pack_id_number}-${index}`}
              position={[lat, lng]}
              icon={icon}
              draggable={false}
              eventHandlers={{
                dragend: (event) => handleMarkerDragEnd(index, event),
              }}
            >
              <Popup>
                <StyledPopupContent>
                  {wp.job_pack_id_number}
                  <br />
                  {wp.address}
                  <br />
                  {wp.coordinates}
                </StyledPopupContent>
              </Popup>
            </Marker>
          );
        })}
        {routePositions.length > 0 && (
          <Polyline positions={routePositions} color="blue" />
        )}
      </MapContainer>
    </MapWrapper>
  );
}

export default MapView;
