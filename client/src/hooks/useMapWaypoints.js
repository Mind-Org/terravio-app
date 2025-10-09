import { useState, useCallback } from "react";
import { geocodeAddress, reverseGeocode } from "../services/apiRequests_map";

export function useMapWaypoints(mapRef, civils) {
  const [waypoints, setWaypoints] = useState([]);
  const [startPoint, setStartPoint] = useState(null);
  const [currentInput, setCurrentInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [dragIndex, setDragIndex] = useState(null);
  const [isAddressSearch, setIsAddressSearch] = useState(true);

  const handleInputChange = (e) => {
    setCurrentInput(e.target.value);
    setErrorMessage("");
  };

  const handleAddWaypoint = useCallback(async () => {
    if (!currentInput) {
      setErrorMessage("Please enter an address or Job Pack ID.");
      return;
    }

    if (isAddressSearch) {
      try {
        const coordinates = await geocodeAddress(currentInput);
        if (coordinates && !isNaN(coordinates.lat) && !isNaN(coordinates.lng)) {
          setStartPoint({
            lat: coordinates.lat,
            lng: coordinates.lng,
            address: currentInput,
            job_pack_id_number: "Manual Address",
            coordinates: `${coordinates.lat},${coordinates.lng}`,
          });
          setCurrentInput("");
          setErrorMessage("");
        } else {
          setErrorMessage("No coordinates found for this address.");
        }
      } catch (error) {
        setErrorMessage(`Geocoding error: ${error.message}`);
      }
    } else {
      const selectedCivil = civils.find(
        (civil) => civil.job_pack_id_number === currentInput
      );
      if (selectedCivil) {
        const [lat, lng] = selectedCivil.coordinates.split(",").map(Number);
        if (!isNaN(lat) && !isNaN(lng)) {
          setWaypoints((prev) => [...prev, selectedCivil]);
          setCurrentInput("");
          setErrorMessage("");
        } else {
          setErrorMessage(
            `Invalid coordinates for Job Pack ID: ${currentInput}`
          );
        }
      } else {
        setErrorMessage(`No location found for Job Pack ID: ${currentInput}`);
      }
    }
  }, [currentInput, civils, isAddressSearch]);

  const handleMarkerDragEnd = async (index, event) => {
    const { lat, lng } = event.target.getLatLng();
    if (isNaN(lat) || isNaN(lng)) {
      setErrorMessage("Invalid coordinates after dragging marker.");
      return;
    }
    try {
      const address = await reverseGeocode(lat, lng);
      if (index === -1) {
        setStartPoint((prev) => ({
          ...prev,
          lat,
          lng,
          coordinates: `${lat},${lng}`,
          address: address || "Unknown Address",
        }));
      } else {
        setWaypoints((prev) =>
          prev.map((wp, i) =>
            i === index
              ? {
                  ...wp,
                  coordinates: `${lat},${lng}`,
                  address: address || "Custom location",
                }
              : wp
          )
        );
      }
    } catch (error) {
      setErrorMessage(`Reverse geocoding error: ${error.message}`);
    }
  };

  const handleDragStart = (index) => setDragIndex(index);

  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (dropIndex) => {
    if (dragIndex === null || dragIndex === dropIndex) return;
    const updatedWaypoints = [...waypoints];
    const [draggedItem] = updatedWaypoints.splice(dragIndex, 1);
    updatedWaypoints.splice(dropIndex, 0, draggedItem);
    setWaypoints(updatedWaypoints);
    setDragIndex(null);
  };

  const clearRoutes = () => {
    setWaypoints([]);
    setStartPoint(null);
    setErrorMessage("");
    if (mapRef.current) {
      mapRef.current.setView([53.318361, -6.404306], 13);
    }
  };

  return {
    waypoints,
    setWaypoints,
    startPoint,
    setStartPoint,
    currentInput,
    errorMessage,
    isAddressSearch,
    setIsAddressSearch,
    handleInputChange,
    handleAddWaypoint,
    handleMarkerDragEnd,
    handleDragStart,
    handleDragOver,
    handleDrop,
    clearRoutes,
  };
}
