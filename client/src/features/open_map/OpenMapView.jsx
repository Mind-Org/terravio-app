import { useRef, useEffect } from "react";
import { Container } from "./OpenMapStyle";
import Sidebar from "./Sidebar";
import { useMapWaypoints } from "../../hooks/useMapWaypoints";
import { useCivilForMap, useRouteData } from "./useRouteData";
import { useGeolocation } from "./useGeolocation";
import L from "leaflet"; // Import Leaflet for bounds calculation
import MapView from "./MapView";

function OpenMapView() {
  const mapRef = useRef(null);
  const { civils, isLoading, isFetching, error } = useCivilForMap();
  const {
    position,
    isLoading: geoLoading,
    error: geoError,
    getPosition,
  } = useGeolocation();
  const {
    waypoints,
    setWaypoints,
    startPoint,
    setStartPoint,
    currentInput,
    errorMessage,
    setErrorMessage,
    isAddressSearch,
    setIsAddressSearch,
    handleInputChange,
    handleAddWaypoint,
    handleMarkerDragEnd,
    handleDragStart,
    handleDragOver,
    handleDrop,
    clearRoutes,
  } = useMapWaypoints(mapRef, civils);

  // Validate and construct allStops with valid coordinates only
  const allStops = [];
  if (startPoint && !isNaN(startPoint.lat) && !isNaN(startPoint.lng)) {
    allStops.push([startPoint.lng, startPoint.lat]);
  }
  waypoints.forEach((wp) => {
    const [lat, lng] = wp.coordinates.split(",").map(Number);
    if (!isNaN(lat) && !isNaN(lng)) {
      allStops.push([lng, lat]);
    } else {
      setErrorMessage(
        `Invalid coordinates for Job Pack ID: ${wp.job_pack_id_number}`
      );
    }
  });

  const {
    routeData,
    isLoading: isRouteLoading,
    isError,
    error: routeError,
  } = useRouteData({
    stops: allStops.length >= 2 ? allStops : [],
  });

  // Set error message for routing errors
  useEffect(() => {
    if (isError && routeError) {
      setErrorMessage(
        routeError.message ||
          "Error fetching route data. Please check the input."
      );
    }
  }, [isError, routeError, setErrorMessage]);

  const routePositions =
    routeData?.features?.[0]?.geometry?.coordinates?.map(([lng, lat]) => [
      lat,
      lng,
    ]) || [];
  const segments = routeData?.features?.[0]?.properties?.segments || [];

  // Effect to adjust map bounds when startPoint or waypoints change
  useEffect(() => {
    if (mapRef.current && (startPoint || waypoints.length > 0)) {
      const validPoints = [
        ...(startPoint && !isNaN(startPoint.lat) && !isNaN(startPoint.lng)
          ? [[startPoint.lat, startPoint.lng]]
          : []),
        ...waypoints
          .map((wp) => {
            const [lat, lng] = wp.coordinates.split(",").map(Number);
            return !isNaN(lat) && !isNaN(lng) ? [lat, lng] : null;
          })
          .filter(Boolean),
      ];
      if (validPoints.length > 0) {
        const bounds = L.latLngBounds(validPoints);
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      } else {
        // Fallback to default center if no valid points
        mapRef.current.setView([53.3505636422045, -6.260184410416899], 13);
      }
    }
  }, [startPoint, waypoints]);

  if (isLoading || isFetching || geoLoading || isRouteLoading) {
    return <div>Loading map...</div>;
  }

  if (error || geoError) {
    setErrorMessage(error?.message || geoError);
  }

  const center =
    startPoint && !isNaN(startPoint.lat) && !isNaN(startPoint.lng)
      ? [startPoint.lat, startPoint.lng]
      : [53.3505636422045, -6.260184410416899];

  return (
    <Container>
      <Sidebar
        isAddressSearch={isAddressSearch}
        setIsAddressSearch={setIsAddressSearch}
        currentInput={currentInput}
        handleInputChange={handleInputChange}
        handleAddWaypoint={handleAddWaypoint}
        clearRoutes={clearRoutes}
        startPoint={startPoint}
        waypoints={waypoints}
        segments={segments}
        handleDragStart={handleDragStart}
        handleDragOver={handleDragOver}
        handleDrop={handleDrop}
        errorMessage={errorMessage}
        getPosition={getPosition}
        position={position}
        setStartPoint={setStartPoint}
        setWaypoints={setWaypoints}
        mapRef={mapRef}
      />
      <MapView
        center={center}
        waypoints={waypoints}
        startPoint={startPoint}
        routePositions={routePositions}
        handleMarkerDragEnd={handleMarkerDragEnd}
        mapRef={mapRef}
      />
    </Container>
  );
}

export default OpenMapView;
