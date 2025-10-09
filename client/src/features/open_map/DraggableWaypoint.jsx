import { DraggableListItem, RouteListInfo, DraggableBtn } from "./OpenMapStyle";
import Heading from "../../ui/Heading";
import { RFIBtn } from "../../ui/RFIBtn";
import { MdOutlineRemoveCircle, MdOutlineDragIndicator } from "react-icons/md";
import { FaMapPin } from "react-icons/fa6";

function DraggableWaypoint({
  type,
  data,
  index,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  onRemove,
}) {
  return (
    <DraggableListItem
      type={type}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {type === "starting-point" ? (
        <FaMapPin />
      ) : (
        <DraggableBtn>
          {draggable && <MdOutlineDragIndicator size={15} />}
        </DraggableBtn>
      )}
      <RouteListInfo>
        <Heading type="vm-h4">
          {type === "starting-point"
            ? "Starting Point"
            : `Destination ${index + 1}`}
        </Heading>
        <strong>{data.job_pack_id_number}</strong>
        <p>{data.address}</p>
      </RouteListInfo>
      <RFIBtn onClick={onRemove}>
        <MdOutlineRemoveCircle size={15} />
      </RFIBtn>
    </DraggableListItem>
  );
}

export default DraggableWaypoint;
