import React from "react";
import Button from "../../ui/Button";
import { MdOutlineAddLocationAlt, MdOutlineWorkOutline } from "react-icons/md";
import { FaMapLocationDot } from "react-icons/fa6";
import { BiCurrentLocation } from "react-icons/bi";
import { MapControls } from "./OpenMapStyle";
import {
  GeoLocationIcon,
  SearchContainer,
  SearchIcon,
  SearchInput,
} from "../../ui/SearchInput";
import { reverseGeocode } from "../../services/apiRequests_map";
import { TbRouteOff } from "react-icons/tb";

function SearchBar({
  isAddressSearch,
  setIsAddressSearch,
  currentInput,
  handleInputChange,
  handleAddWaypoint,
  clearRoutes,
  inputRef,
  startPoint,
  waypoints,
  getPosition,
  position,
  setStartPoint,
  mapRef,
}) {
  const handleGeolocation = async () => {
    try {
      getPosition();
    } catch (error) {
      console.error("Geolocation error:", error);
    }
  };

  // Effect to update startPoint when position changes
  React.useEffect(() => {
    if (position) {
      // Reverse geocode to get address
      reverseGeocode(position.lng, position.lat)
        .then((address) => {
          setStartPoint({
            lat: position.lat,
            lng: position.lng,
            address: address || "Current Location",
            job_pack_id_number: "Current Location",
            coordinates: `${position.lat},${position.lng}`,
          });
          if (mapRef.current) {
            mapRef.current.setView([position.lat, position.lng], 13);
          }
        })
        .catch((error) => {
          console.error("Reverse geocoding error:", error);
          setStartPoint({
            lat: position.lat,
            lng: position.lng,
            address: "Current Location",
            job_pack_id_number: "Current Location",
            coordinates: `${position.lat},${position.lng}`,
          });
          if (mapRef.current) {
            mapRef.current.setView([position.lat, position.lng], 13);
          }
        });
    }
  }, [position, setStartPoint, mapRef]);

  return (
    <>
      <MapControls>
        <Button
          onClick={() => setIsAddressSearch(!isAddressSearch)}
          title={
            isAddressSearch ? "Search by Job Pack ID" : "Search by Address"
          }
        >
          {isAddressSearch ? (
            <>
              <MdOutlineWorkOutline />
              <span>Search Job Pack ID</span>
            </>
          ) : (
            <>
              <FaMapLocationDot />
              <span>Search Address</span>
            </>
          )}
        </Button>
      </MapControls>
      <SearchContainer>
        {isAddressSearch ? (
          <GeoLocationIcon>
            <Button
              $variation="geoloc"
              $size="geoloc_size"
              onClick={handleGeolocation} // Use new handler
              disabled={false}
              title="Your Location"
            >
              <BiCurrentLocation size={15} />
            </Button>
          </GeoLocationIcon>
        ) : (
          <SearchIcon />
        )}
        <SearchInput
          type="text"
          ref={inputRef}
          placeholder={
            isAddressSearch
              ? "Your Location or Search starting point"
              : "Enter Job Pack ID Number"
          }
          value={currentInput}
          onChange={handleInputChange}
        />
      </SearchContainer>
      <MapControls>
        <Button onClick={handleAddWaypoint}>
          <MdOutlineAddLocationAlt size={15} title="Add Destination" />
        </Button>
        <Button
          onClick={clearRoutes}
          disabled={!startPoint && waypoints.length === 0}
        >
          <TbRouteOff size={15} title="Clear Routes" />
        </Button>
      </MapControls>
    </>
  );
}

export default SearchBar;
