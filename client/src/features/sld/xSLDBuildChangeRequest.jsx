import Spinner from "../../ui/Spinner";
import Empty from "../../ui/Empty";
import Row from "../../ui/Row";
import { useMoveBack } from "../../hooks/useMoveBack";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import { TiArrowBackOutline } from "react-icons/ti";
import { useParams } from "react-router-dom";
import Table, { Col } from "../../ui/Table";
import { useBuildChangeRequest } from "./useSLD";
import SLDBuildChangeRequestRow from "./xSLDBuildChangeRequestRow";
import { AiOutlineBuild } from "react-icons/ai";
import SLDBuildChangeRequestTable from "./SLDBuildChangeRequestTable";
import { useMemo } from "react";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";

function SLDBuildChangeRequest() {
  const { unique_id } = useParams();
  const { moveBack, isNewTab } = useMoveBack();
  const { buildChangeRequestData, isLoading, domainMap, error } =
    useBuildChangeRequest();

  const getBuildChangeDisplayValue = useMemo(
    () => createGetDisplayValue(domainMap, { loading: isLoading }),
    [domainMap, isLoading]
  );

  const buildManagementData = buildChangeRequestData.map((item) => ({
    ...item.attributes,
  }));

  const matchedBuild = buildManagementData.find(
    (bm) => bm.unique_id === unique_id
  );

  const dependencyProp = {
    ...matchedBuild,
    getBuildChangeDisplayValue,
  };

  if (isLoading) return <Spinner />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <Heading as="h2">
        <AiOutlineBuild />
        {`Build Change Request`}
      </Heading>

      <SLDBuildChangeRequestTable dependency={dependencyProp} />

      <Row>
        <ButtonGroup>
          <Button
            $size="medium"
            onClick={moveBack}
            title={
              isNewTab ? `Go to Civils ID:${unique_id}` : "Go to Civils List"
            }
          >
            <TiArrowBackOutline />
          </Button>
        </ButtonGroup>
      </Row>

      {/* <CostTrackerRelatedFromSurveyForm GlobalID={formattedGlobalID} /> */}
      <Table
        role="fibreduct-tracker"
        $tblType="second_tbl"
        type="child-fibre_ducts"
      >
        <Table.Header role="row">
          <Col type="tbl-child-header"></Col>
          <Col type="tbl-child-header">Creator</Col>
          <Col type="tbl-child-header">Status</Col>
          <Col type="tbl-child-header-center">Mode</Col>
        </Table.Header>
        <Table.BodyRender>
          {matchedBuild.length > 0 ? (
            matchedBuild.map((data) => (
              <SLDBuildChangeRequestRow key={data.GlobalID} data={data} />
            ))
          ) : (
            <Empty dataName="Build Change Request" />
          )}
        </Table.BodyRender>
      </Table>
    </>
  );
}

export default SLDBuildChangeRequest;
