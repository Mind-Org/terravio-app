import { Col } from "../../ui/Table";
import { formatDateVM } from "../../utils/helpers";
import { CardStackContent } from "../civils/CivilStyles";
import { DataCardInfo } from "../civils/DataCardInfo";

function BlRowDataRaised({ sub_child, getDisplayValue }) {
  return (
    <>
      <CardStackContent type="child-survey-form-info">
        <Col>
          <strong>Date Raised:</strong>
          <DataCardInfo data_field={formatDateVM(sub_child.date_raised)} />
        </Col>
        <Col>
          <strong>Raised by:</strong>
          <DataCardInfo data_field={sub_child.Creator} />
        </Col>
        <Col>
          <strong>Location:</strong>
          <DataCardInfo
            data_field={getDisplayValue("location", sub_child.location)}
          />
        </Col>
        <Col>
          <strong>Surface Type:</strong>
          <DataCardInfo
            data_field={getDisplayValue("surface_type", sub_child.surface_type)}
          />
        </Col>
        <Col>
          <strong>Comments:</strong>
          <DataCardInfo data_field={sub_child.comments} />
        </Col>
      </CardStackContent>
      <hr />
      <CardStackContent
        type="child-survey-form-info"
        $blockage_container={true}
      >
        <Col>
          <strong>Is the work under a tree canopy?</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "work_under_tree_canopy",
              sub_child.work_under_tree_canopy
            )}
          />
        </Col>
        <Col>
          <strong>Is there a traffic lights within 30 meters?</strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "traffic_lights_within_30m",
              sub_child.traffic_lights_within_30m
            )}
          />
        </Col>
        <Col>
          <strong>
            Is there a bus stop/Luas line/train line within 30 meters?
          </strong>
          <DataCardInfo
            data_field={getDisplayValue(
              "bus_stop_luas_train_line_within_30m",
              sub_child.bus_stop_luas_train_line_within_30m
            )}
          />
        </Col>
        <Col>
          <strong>Distance from rodding point 1:</strong>
          <DataCardInfo data_field={sub_child.distance_from_rodding_point_1} />
        </Col>
        <Col>
          <strong>Distance from rodding point 2:</strong>
          <DataCardInfo data_field={sub_child.distance_from_rodding_point_2} />
        </Col>
      </CardStackContent>
    </>
  );
}

export default BlRowDataRaised;
