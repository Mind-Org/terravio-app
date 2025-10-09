import Spinner from "../../ui/Spinner";

import Empty from "../../ui/Empty";
import styled from "styled-components";

import Row from "../../ui/Row";

import { useMoveBack } from "../../hooks/useMoveBack";
import Heading from "../../ui/Heading";

import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import { TiArrowBackOutline } from "react-icons/ti";
import { useParams } from "react-router-dom";
import { useChambers } from "./useChambers";
import Table, { Col } from "../../ui/Table";
import ChamberRow from "./ChamberRow";
import { StatusCol } from "../../styles/Statuses";
import { AiOutlineInbox } from "react-icons/ai";

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

function ChambersTracker() {
  const { job_pack_id } = useParams();
  const { moveBack, isNewTab } = useMoveBack();
  const { chambers, isLoading, error } = useChambers();

  if (isLoading) return <Spinner />;
  if (error) return <div>Error: {error.message}</div>;

  // Find the matching job_pack_id
  const objChambers = Object.values(chambers)
    .flat()
    .filter((chamber) => chamber.attributes.job_pack_id === job_pack_id);

  const getParentOLTName = Object.keys(chambers)[0];

  return (
    <>
      <Heading as="h2">
        <AiOutlineInbox />
        {`Chambers Tracker`}
      </Heading>

      <Row type="horizontal">
        <HeadingGroup>
          <Heading as="child-feature-detail">
            <p>
              <b>JobPack ID: </b>
              {job_pack_id}
            </p>
            <p>
              <b>OLT Name: </b>
              {getParentOLTName}
            </p>
            <br />
            {/* Description of works: {description_of_works} */}
          </Heading>
        </HeadingGroup>
      </Row>

      <Row>
        <ButtonGroup>
          <Button
            $size="medium"
            onClick={moveBack}
            title={
              isNewTab ? `Go to Civils ID:${job_pack_id}` : "Go to Civils List"
            }
          >
            <TiArrowBackOutline />
          </Button>
        </ButtonGroup>
      </Row>

      {/* <AddWayleave rfi={rfi} title="Add New Wayleave" /> */}

      <Table role="chamber-tracker" $tblType="second_tbl" type="child-chambers">
        <Table.Header role="row">
          <Col type="tbl-child-header"></Col>
          <Col type="tbl-child-header">label</Col>
          <StatusCol type="tbl-child-header">civil_status</StatusCol>
          <Col type="tbl-child-header">owner</Col>
          <Col type="tbl-child-header">surface</Col>
          <Col type="tbl-child-header">ch_type</Col>
          <Col type="tbl-child-header">Remedial_Civils</Col>
          <Col type="tbl-child-header">comments</Col>
          <Col type="tbl-child-header-center">Mode</Col>
        </Table.Header>
        <Table.BodyRender>
          {objChambers.length > 0 ? (
            objChambers
              .sort(
                (a, b) =>
                  new Date(b.attributes.ent_creatdate) -
                  new Date(a.attributes.ent_creatdate)
              )
              .map((chamber) => (
                <ChamberRow
                  key={chamber.attributes.GlobalID}
                  chamber={chamber.attributes}
                />
              ))
          ) : (
            <Empty dataName="Chamber" />
          )}
        </Table.BodyRender>
      </Table>
    </>
  );
}

export default ChambersTracker;
