import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import { MdOutlinePostAdd } from "react-icons/md";
import CreateCostTrackerForm from "./CreateCostTrackerForm";

function AddCostTracker({ costtracker, title = "" }) {
  return (
    <div>
      <Modal>
        <Modal.Open opens="costtracker-form">
          <Button $size="medium" title={title}>
            <MdOutlinePostAdd /> <span>Add Cost Tracker</span>
          </Button>
        </Modal.Open>
        <Modal.Window name="costtracker-form">
          <CreateCostTrackerForm costtracker={costtracker} />
        </Modal.Window>
      </Modal>
    </div>
  );
}
export default AddCostTracker;
