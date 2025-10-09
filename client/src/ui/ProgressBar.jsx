import React, { useEffect, useState, useRef } from "react";
import styled from "styled-components";
import { getCivilStatusValue } from "../data/data-vm-mapping";
import { isLightColor, statusColors } from "../styles/Statuses";
import { Tooltip } from "react-tooltip";

const ProgressContainer = styled.div`
  display: flex;
  height: 15px;
  background-color: var(--color-grey-200);
  border-radius: 5px;
  overflow: hidden;
  position: relative;
`;

const ProgressSegment = styled.div`
  height: 100%;
  width: ${(props) => props.width}%;
  background-color: ${(props) => props.$bgColor};
  transition: ${(props) =>
    props.$withTransition ? "width 1s ease-in-out" : "none"};
  position: relative;
  cursor: pointer;
  padding: 0 5px;
`;

const ProgressCounter = styled.span`
  color: ${(props) => props.$textColor || "inherit"};
`;

const animatedCache = new Map(); // persists across mounts

const ProgressBar = ({ civilStatusCounts, jobPackId }) => {
  const [withTransition, setWithTransition] = useState(false);
  const hasAnimatedRef = useRef(animatedCache.has(jobPackId));

  const total = Object.values(civilStatusCounts).reduce(
    (sum, count) => sum + count,
    0
  );

  const [animatedWidths, setAnimatedWidths] = useState(
    Object.keys(civilStatusCounts).reduce(
      (acc, status) => ({ ...acc, [status]: 0 }),
      {}
    )
  );

  // Animate only the *first* time per jobPackId
  useEffect(() => {
    const targetWidths = Object.fromEntries(
      Object.entries(civilStatusCounts).map(([status, count]) => [
        status,
        total > 0 ? (count / total) * 100 : 0,
      ])
    );

    if (!hasAnimatedRef.current) {
      setWithTransition(true);

      const timeout = setTimeout(() => {
        setAnimatedWidths(targetWidths);

        setTimeout(() => {
          setWithTransition(false);
          hasAnimatedRef.current = true;
          animatedCache.set(jobPackId, true); // mark as animated globally
        }, 1000);
      }, 300);

      return () => clearTimeout(timeout);
    } else {
      setAnimatedWidths(targetWidths); // snap instantly
    }
  }, [civilStatusCounts, total, jobPackId]);

  return (
    <>
      <ProgressContainer>
        {Object.entries(civilStatusCounts).map(([status, count]) => {
          const tooltipId = `tooltip-${jobPackId}-${status}`;
          const bgColor = statusColors[status] || "var(--color-grey-no-status)";
          const textColor = isLightColor(bgColor)
            ? "var(--color-grey-700)"
            : "var(--color-grey-0)";

          return (
            <ProgressSegment
              key={status}
              width={animatedWidths[status]}
              $bgColor={bgColor}
              $withTransition={withTransition}
              data-tooltip-id={tooltipId}
              data-tooltip-content={`${getCivilStatusValue(
                Number(status)
              )}: ${count}`}
            >
              <ProgressCounter $textColor={textColor}>{count}</ProgressCounter>
            </ProgressSegment>
          );
        })}
      </ProgressContainer>

      {Object.keys(civilStatusCounts).map((status) => (
        <Tooltip
          key={status}
          id={`tooltip-${jobPackId}-${status}`}
          place="top"
          effect="solid"
        />
      ))}
    </>
  );
};

export default ProgressBar;
