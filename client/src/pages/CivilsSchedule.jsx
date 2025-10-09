import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CivilScheduleTableOperations from "../features/civils_schedule/CivilScheduleTableOperations";
import CivilScheduleGanttChart from "../features/civils_schedule/CivilScheduleGanttChart";
import { ReportsContainer, RowContainerTable } from "../styles/ReportStyles";
import CivilScheduleTable from "../features/civils_schedule/CivilScheduleTable";

function CivilsSchedule() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h2">Civils Schedule</Heading>
      </Row>
      <ReportsContainer type="civil_schedule_container">
        <RowContainerTable>
          <CivilScheduleTable />
        </RowContainerTable>
        <Row>
          <CivilScheduleTableOperations />
          <CivilScheduleGanttChart />
        </Row>
      </ReportsContainer>
    </>
  );
}

export default CivilsSchedule;
