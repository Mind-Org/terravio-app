import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CivilTable from "../features/civils/CivilTable";
import CivilTableOperations from "../features/civils/CivilTableOperations";

function Civils() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h2">Civil Works</Heading>
      </Row>

      <Row>
        <CivilTableOperations />
        <CivilTable />
      </Row>
    </>
  );
}

export default Civils;
