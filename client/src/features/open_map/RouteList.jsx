import React, { useState } from "react";
import {
  RouteListStyle,
  RouteDetails,
  RouteDetailsWrap,
  InstructionList,
  InstructionItem,
  Title,
} from "./OpenMapStyle";
import DraggableWaypoint from "./DraggableWaypoint";
import { distanceInKM, durationInMin } from "../../utils/helpers";
import { FaAngleUp, FaAngleDown } from "react-icons/fa6";

function RouteList({
  startPoint,
  waypoints,
  segments,
  handleDragStart,
  handleDragOver,
  handleDrop,
  setStartPoint,
  setWaypoints,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {startPoint && (
        <RouteListStyle>
          <DraggableWaypoint
            type="starting-point"
            data={startPoint}
            onRemove={() => setStartPoint(null)}
          />
        </RouteListStyle>
      )}
      {waypoints.length > 0 && (
        <RouteListStyle>
          {waypoints.map((wp, index) => (
            <React.Fragment key={`${wp.job_pack_id_number}-${index}`}>
              <RouteDetails type="route_between">
                <FaAngleUp />
                <p>
                  {distanceInKM(segments[index]?.distance)} |{" "}
                  {durationInMin(segments[index]?.duration)}
                </p>
                <FaAngleDown />
              </RouteDetails>
              <DraggableWaypoint
                type="destination"
                data={wp}
                index={index}
                draggable={waypoints.length >= 2}
                onDragStart={() => handleDragStart(index)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(index)}
                onRemove={() =>
                  setWaypoints((prev) => prev.filter((_, i) => i !== index))
                }
              />
            </React.Fragment>
          ))}
        </RouteListStyle>
      )}
      {segments.length > 0 && (
        <RouteDetails type="route_instructions">
          <RouteDetailsWrap onClick={() => setIsExpanded(!isExpanded)}>
            <Title>Route Instructions</Title>
            {isExpanded ? <FaAngleUp /> : <FaAngleDown />}
          </RouteDetailsWrap>
          {isExpanded && (
            <InstructionList>
              {segments.map((segment, segIdx) =>
                segment.steps.map((step, stepIdx) => (
                  <InstructionItem key={`${segIdx}-${stepIdx}`}>
                    {step.instruction} <br />
                    <strong>
                      <small>
                        {distanceInKM(step.distance)},{" "}
                        {durationInMin(step.duration)}
                      </small>
                    </strong>
                  </InstructionItem>
                ))
              )}
            </InstructionList>
          )}
        </RouteDetails>
      )}
    </>
  );
}

export default RouteList;
