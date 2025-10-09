import Heading from "../ui/Heading";
import Row from "../ui/Row";
import WebMapView from "../features/web_map/WebMapView";

function WebMap() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h2">VM Web Map</Heading>
      </Row>
      <Row type="horizontal">
        <WebMapView />
      </Row>
    </>
  );
}

export default WebMap;
