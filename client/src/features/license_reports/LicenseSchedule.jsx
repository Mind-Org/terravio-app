import { ControlContainer } from "../../styles/ReportStyles";
import {
  PowerBI_LicenseSchedule_URL,
  VMK_CIVILS_MRL_UPDATE_URL,
} from "../../utils/constants";
import { RFIBtn } from "../../ui/RFIBtn";
import { IoUnlinkOutline } from "react-icons/io5";

function LicenseSchedule() {
  return (
    <>
      <ControlContainer>
        <RFIBtn
          to={VMK_CIVILS_MRL_UPDATE_URL}
          title="Open Vmk Civils MRL Update"
          useButtonStyle={true}
        >
          <IoUnlinkOutline />
          <span>Update License Status</span>
        </RFIBtn>
      </ControlContainer>
      <iframe
        title="VMK_Civils_Schedule"
        width="100%"
        height="100%"
        src={PowerBI_LicenseSchedule_URL}
        allowFullScreen
        style={{ minHeight: "calc(100vh - 80px)", border: "none" }}
      ></iframe>
    </>
  );
}

export default LicenseSchedule;
