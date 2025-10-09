import { useSLDContext } from "../../context/SLDContext";
import SLDLegend from "./SLDLegend";
import {
  Container,
  ContainerNetwork,
  MessageContainer,
  SLDNetworkWrapper,
} from "./SLDStyle";

function SLDView() {
  const { oltName, isLoading, containerRef, showLegend } = useSLDContext();

  return (
    <Container>
      <ContainerNetwork>
        {/* Legend at bottom */}
        <SLDLegend showLegend={showLegend} />
        {oltName && (
          <SLDNetworkWrapper ref={containerRef}>
            {isLoading && <MessageContainer>Loading SLD...</MessageContainer>}
          </SLDNetworkWrapper>
        )}
        {!oltName && !isLoading && (
          <MessageContainer $dimmed>
            {`Enter OLT (e.g., 209) and Generate.`}
          </MessageContainer>
        )}
      </ContainerNetwork>
    </Container>
  );
}

export default SLDView;
