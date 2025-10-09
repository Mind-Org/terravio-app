import Row from "../ui/Row";

import OpenMapView from "../features/open_map/OpenMapView";

function OpenMap() {
  return (
    <>
      <Row type="horizontal">
        <OpenMapView />
      </Row>
    </>
  );
}

export default OpenMap;
