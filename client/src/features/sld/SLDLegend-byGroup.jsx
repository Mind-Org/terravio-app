import { feeder_cabling_status, splice_reel_end } from "../../styles/Statuses";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import { Col } from "../../ui/Table";
import {
  LegendContainer,
  LegendItem,
  LegendLabel,
  LegendLine,
  LegendOval,
} from "./SLDStyle";
import { useSLD } from "./useSLD";

function SLDLegend() {
  const { domainMap: feederDomainMap } = useSLD("feeder_cables");
  const { domainMap: spliceDomainMap } = useSLD("splice_closures");

  // Extract cabling_status codedValues from feederDomainMap
  let cablingStatus = feederDomainMap?.get("cabling_status")?.codedValues || [];
  let reelEndFields = spliceDomainMap?.get("reel_end")?.codedValues || [];

  const defaultStatuses = [
    { name: "with Dependency", code: "dep" },
    { name: "undefined", code: "undef" },
  ];
  // Merge default statuses, avoiding duplicates based on 'name'
  cablingStatus = [
    ...defaultStatuses.filter(
      (defaultStatus) =>
        !cablingStatus.some((status) => status.name === defaultStatus.name)
    ),
    ...cablingStatus,
  ];
  // Helper to group statuses by color but preserve dashed/undefined flags
  const groupByColor = (statuses, colorMap) => {
    const grouped = {};
    statuses.forEach(({ name, code }) => {
      const color =
        name === "undefined"
          ? "var(--color-grey-900)"
          : colorMap[code] || "var(--color-grey-500)";
      if (!grouped[color]) grouped[color] = [];
      grouped[color].push({
        name,
        code,
        isDashed: name === "with Dependency",
        isUndefined: name === "undefined",
      });
    });
    return Object.entries(grouped).map(([color, items]) => ({
      color,
      items,
    }));
  };

  const cablingStatusGrouped = groupByColor(
    cablingStatus,
    feeder_cabling_status
  );
  const reelEndGrouped = groupByColor(reelEndFields, splice_reel_end);

  return (
    <LegendContainer>
      <Row type="sld-row-legend">
        <Col type="sld-legend">
          {cablingStatusGrouped.length > 0 ? (
            <>
              <Heading as="h4">Cabling Status</Heading>
              {cablingStatusGrouped.map(({ color, items }) => (
                <LegendItem key={color}>
                  <LegendLine
                    $color={color}
                    $isDashed={items.some((i) => i.isDashed)}
                    $isUndefined={items.some((i) => i.isUndefined)}
                  />
                  <LegendLabel>
                    {items.map((i) => i.name).join(" | ")}
                  </LegendLabel>
                </LegendItem>
              ))}
            </>
          ) : (
            <LegendLabel>No cabling status data available</LegendLabel>
          )}
        </Col>
        <Col type="sld-legend">
          {reelEndGrouped.length > 0 ? (
            <>
              <Heading as="h4">Reel End</Heading>
              {reelEndGrouped.map(({ color, items }) => (
                <LegendItem key={color}>
                  <LegendOval $color={color} />
                  <LegendLabel>
                    {items.map((i) => i.name).join(" | ")}
                  </LegendLabel>
                </LegendItem>
              ))}
            </>
          ) : (
            <LegendLabel>No reel_end data available</LegendLabel>
          )}
        </Col>
      </Row>
    </LegendContainer>
  );
}

export default SLDLegend;
