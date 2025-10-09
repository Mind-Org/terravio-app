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
import { useFibreDuct } from "./useFibreDuct";
import FibreDuctRow from "./FibreDuctRow";
import Table, { Col } from "../../ui/Table";
import { StatusCol } from "../../styles/Statuses";
import { BsHddNetwork } from "react-icons/bs";

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

function FibreDuctTracker() {
  const { job_pack_id } = useParams();
  const { moveBack, isNewTab } = useMoveBack();
  const { fibreDucts, isLoading, error } = useFibreDuct();

  if (isLoading) return <Spinner />;
  if (error) return <div>Error: {error.message}</div>;

  // Find the matching job_pack_id
  const ducts = Object.values(fibreDucts)
    .flat()
    .filter((duct) => duct.attributes.job_pack_id === job_pack_id);

  const getParentOLTName = Object.keys(fibreDucts)[0];

  return (
    <>
      <Heading as="h2">
        <BsHddNetwork />
        {`Fibre Ducts Tracker`}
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

      <Table
        role="fibreduct-tracker"
        $tblType="second_tbl"
        type="child-fibre_ducts"
      >
        <Table.Header role="row">
          <Col type="tbl-child-header"></Col>
          <Col type="tbl-child-header">duct_id</Col>
          <StatusCol type="tbl-child-header">civil_status</StatusCol>
          <Col type="tbl-child-header">owner</Col>
          <Col type="tbl-child-header">surface</Col>
          <Col type="tbl-child-header">rc_type</Col>
          <Col type="tbl-child-header">duct_provi</Col>
          <Col type="tbl-child-header">ductuse</Col>
          <Col type="tbl-child-header">distductsi</Col>
          <Col type="tbl-child-header">ductroped</Col>
          <Col type="tbl-child-header">duct proving status</Col>
          <Col type="tbl-child-header">comments</Col>
          <Col type="tbl-child-header-center">Mode</Col>
        </Table.Header>
        <Table.BodyRender>
          {ducts.length > 0 ? (
            ducts
              .sort(
                (a, b) =>
                  new Date(b.attributes.ent_creatdate) -
                  new Date(a.attributes.ent_creatdate)
              )
              .map((duct) => (
                <FibreDuctRow
                  key={duct.attributes.GlobalID}
                  duct={duct.attributes}
                />
              ))
          ) : (
            <Empty dataName="Fibre Duct" />
          )}
        </Table.BodyRender>
      </Table>
    </>
  );
}

export default FibreDuctTracker;
