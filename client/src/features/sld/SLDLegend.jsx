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

function SLDLegend({ showLegend }) {
  const { domainMap: feederDomainMap } = useSLD("feeder_cables");
  const { domainMap: spliceDomainMap } = useSLD("splice_closures");

  // Extract cabling_status codedValues from feederDomainMap
  let cablingStatus = feederDomainMap?.get("cabling_status")?.codedValues || [];
  let reelEndFields = spliceDomainMap?.get("reel_end")?.codedValues || [];

  const defaultStatuses = [
    { name: "with Dependency", code: "dep" },
    { name: "undefined", code: "undef" },
  ];

  if (cablingStatus.length > 0)
    cablingStatus = [...defaultStatuses, ...cablingStatus];

  return (
    <LegendContainer $visible={showLegend}>
      <Row type="sld-row-legend">
        <Col type="sld-legend">
          {cablingStatus.length > 0 && (
            <>
              <Heading as="h5">CABLING STATUS</Heading>
              {cablingStatus.map(({ name, code }) => (
                <LegendItem key={code}>
                  <LegendLine
                    $color={
                      name === "undefined"
                        ? "var(--color-grey-900)"
                        : feeder_cabling_status[code] || "var(--color-grey-500)"
                    }
                    $isDashed={name === "with Dependency"}
                    $isUndefined={name === "undefined"}
                  />
                  <LegendLabel>{name}</LegendLabel>
                </LegendItem>
              ))}
            </>
          )}
        </Col>
        <Col type="sld-legend">
          {reelEndFields.length > 0 && (
            <>
              <Heading as="h5">REEL END</Heading>
              {reelEndFields.map(({ name, code }) => (
                <LegendItem key={code}>
                  <LegendOval
                    $color={
                      name === "undefined"
                        ? "var(--color-grey-900)"
                        : splice_reel_end[code] || "var(--color-grey-900)"
                    }
                  />
                  <LegendLabel>{name}</LegendLabel>
                </LegendItem>
              ))}
            </>
          )}
        </Col>
      </Row>
    </LegendContainer>
  );
}

export default SLDLegend;
