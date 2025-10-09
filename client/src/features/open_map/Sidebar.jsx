import { useRef, useEffect } from "react";
import {
  SidebarStyle,
  TopLeftPanel,
  TopRightPanel,
  RouteDetails,
  RouteDetailInfo,
  RouteListWrap,
} from "./OpenMapStyle";
import Heading from "../../ui/Heading";

import RouteList from "./RouteList";
import { distanceInKM, durationInMin } from "../../utils/helpers";
import SearchBar from "./Searchbar";

function Sidebar({
  isAddressSearch,
  setIsAddressSearch,
  currentInput,
  handleInputChange,
  handleAddWaypoint,
  clearRoutes,
  startPoint,
  waypoints,
  segments,
  handleDragStart,
  handleDragOver,
  handleDrop,
  errorMessage,
  getPosition,
  position,
  setStartPoint,
  setWaypoints,
  mapRef,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    const input = inputRef.current;
    const callback = (e) => {
      if (e.code === "Enter" || e.code === "NumpadEnter") {
        handleAddWaypoint();
      }
    };
    if (input) input.addEventListener("keydown", callback);
    return () => {
      if (input) input.removeEventListener("keydown", callback);
    };
  }, [handleAddWaypoint]);

  const totalDistance = segments.reduce(
    (sum, segment) => sum + (segment.distance || 0),
    0
  );
  const totalDuration = segments.reduce(
    (sum, segment) => sum + (segment.duration || 0),
    0
  );

  return (
    <>
      <TopLeftPanel>
        <Heading as="h2">Route Analysis</Heading>
      </TopLeftPanel>
      <TopRightPanel>
        <RouteDetails type="route_total">
          <RouteDetailInfo>
            Travel Distance: <strong>{distanceInKM(totalDistance)}</strong>
          </RouteDetailInfo>
          <RouteDetailInfo>
            Travel Duration: <strong>{durationInMin(totalDuration)}</strong>
          </RouteDetailInfo>
        </RouteDetails>
      </TopRightPanel>
      <SidebarStyle>
        <SearchBar
          isAddressSearch={isAddressSearch}
          setIsAddressSearch={setIsAddressSearch}
          currentInput={currentInput}
          handleInputChange={handleInputChange}
          handleAddWaypoint={handleAddWaypoint}
          clearRoutes={clearRoutes}
          inputRef={inputRef}
          startPoint={startPoint}
          waypoints={waypoints}
          getPosition={getPosition}
          position={position}
          setStartPoint={setStartPoint}
          mapRef={mapRef}
        />
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
        <RouteListWrap>
          <RouteList
            startPoint={startPoint}
            waypoints={waypoints}
            segments={segments}
            handleDragStart={handleDragStart}
            handleDragOver={handleDragOver}
            handleDrop={handleDrop}
            setStartPoint={setStartPoint}
            setWaypoints={setWaypoints} // Pass setWaypoints
          />
        </RouteListWrap>
      </SidebarStyle>
    </>
  );
}

export default Sidebar;
