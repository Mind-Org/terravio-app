import Row from "../ui/Row";
import SLDView from "../features/sld/SLDView";
import Heading from "../ui/Heading";
import SLDTableOperations from "../features/sld/SLDTableOperations";
import { SLDProvider } from "../context/SLDContext";
import { useSLDHandlers } from "../features/sld/useSLDHandlers";
import { CardStackContent } from "../features/civils/CivilStyles";
import { RFIBtn } from "../ui/RFIBtn";
import { useState } from "react";
import SLDChartView from "../features/sld/SLDChartView";
import { ExpandableSection } from "../features/civils/ExpandedContent";
import { ParagSVGStyle } from "../features/civils/DataCardInfo";
import { FaChevronCircleUp, FaChevronCircleDown } from "react-icons/fa";
import styled from "styled-components";

const ExpanderContainer = styled.div`
  border-radius: 1rem;
`;

function SLD() {
  const [isExpanded, setIsExpanded] = useState(true);
  const sldHandlers = useSLDHandlers();
  return (
    <SLDProvider value={sldHandlers}>
      <Row type="horizontal">
        <Heading as="h2">SLD Network Diagram</Heading>
      </Row>
      <Row>
        <ExpanderContainer>
          <ExpandableSection $isExpanded={isExpanded}>
            <SLDChartView />
          </ExpandableSection>
          <CardStackContent type="sld-stack-expander">
            <RFIBtn
              $variation="medium"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <ParagSVGStyle type="sld-expander-label">
                {isExpanded ? (
                  <>
                    Hide Dashboard
                    <FaChevronCircleUp />
                  </>
                ) : (
                  <>
                    View Dashboard
                    <FaChevronCircleDown />
                  </>
                )}
              </ParagSVGStyle>
            </RFIBtn>
          </CardStackContent>
        </ExpanderContainer>
        <SLDTableOperations />
        <SLDView />
      </Row>
    </SLDProvider>
  );
}

export default SLD;
