import Empty from "../../ui/Empty";
import Row from "../../ui/Row";
import { useMoveBack } from "../../hooks/useMoveBack";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import { TiArrowBackOutline } from "react-icons/ti";
import { useParams } from "react-router-dom";
import Table, { Col } from "../../ui/Table";
import {
  useBuildChangeRequest,
  useNetworkDependencies,
  useSLDDetails,
} from "./useSLD";
import { IoGitNetworkSharp } from "react-icons/io5";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useMemo } from "react";
import SLDNetworkDependencyRow from "./SLDNetworkDependencyRow";
import { useCivils } from "../civils/useCivils";
import SLDNetworkRowSkeleton from "./SLDNetworkRowSkeleton";
import SLDNetworkDependencyTable from "./SLDNetworkDependencyTable";
import Spinner from "../../ui/Spinner";

function SLDNetworkDependency() {
  const { GlobalID } = useParams();
  const { moveBack, isNewTab } = useMoveBack();
  const {
    sldData: spliceClosure,
    domainMap: spliceDomainMap,
    isLoading: loadingClosures,
  } = useSLDDetails("splice_closures");
  const {
    sldData: feederCable,
    domainMap: feederDomainMap,
    isLoading: loadingCables,
  } = useSLDDetails("feeder_cables");
  const {
    networkDependencies,
    error: dependenciesError,
    isLoading: loadingNetworkDependenies,
  } = useNetworkDependencies();

  const { isLoading: isLoadingBuildManagement } = useBuildChangeRequest();
  const { civils, isLoading: isLoadingCivils } = useCivils();

  const getFeederDisplayValue = useMemo(
    () => createGetDisplayValue(feederDomainMap, { loading: loadingCables }),
    [feederDomainMap, loadingCables]
  );
  const getSpliceDisplayValue = useMemo(
    () => createGetDisplayValue(spliceDomainMap, { loading: loadingClosures }),
    [spliceDomainMap, loadingClosures]
  );

  // Pick the selected entities (for now just take the first matching record)
  const selectedCable = feederCable[0]?.attributes;
  const selectedSplice = spliceClosure[0]?.attributes;

  // Create a map from child_uuid (civil GlobalID) to the relevant fields
  const civilMap = useMemo(() => {
    const map = new Map();
    civils.forEach((civil) => {
      map.set(civil.GlobalID, {
        job_pack_id: civil.job_pack_id,
        civils_status: civil.civils_status,
        olt_name: civil.olt_name,
      });
    });
    return map;
  }, [civils]);

  if (dependenciesError)
    return <Empty dataName="Network Dependencies" error={dependenciesError} />;

  const dependencyProp = {
    selectedCable,
    selectedSplice,
    getSpliceDisplayValue,
    getFeederDisplayValue,
    loadingCables,
    loadingClosures,
  };

  if (loadingNetworkDependenies) return <Spinner />;

  return (
    <>
      <Heading as="h2">
        <IoGitNetworkSharp />
        Network Segments Dependencies
      </Heading>
      <SLDNetworkDependencyTable dependency={dependencyProp} />
      <Row>
        <ButtonGroup>
          <Button
            $size="medium"
            onClick={moveBack}
            title={
              isNewTab ? `Go to Civils ID:${GlobalID}` : "Go to Civils List"
            }
          >
            <TiArrowBackOutline />
          </Button>
        </ButtonGroup>
      </Row>
      <Table role="sld-tracker" $tblType="second_tbl" type="child-build-change">
        <Table.Header role="row">
          <Col type="tbl-child-header"></Col>
          <Col type="tbl-child-header">Name</Col>
          <Col type="tbl-child-header">Status</Col>
          <Col type="tbl-child-header">Reference ID</Col>
          <Col type="tbl-child-header-end">Mode</Col>
        </Table.Header>

        <Table.BodyRender>
          {networkDependencies.length > 0 ? (
            (() => {
              const filtered = networkDependencies.filter(
                (dep) => dep.attributes.parent_uuid === GlobalID
              );

              if (filtered.length === 0) {
                return <Empty dataName="Network Dependencies" />;
              }

              if (isLoadingCivils || isLoadingBuildManagement) {
                return Array.from({ length: filtered.length }).map(
                  (_, index) => <SLDNetworkRowSkeleton key={index} />
                );
              }

              return filtered.map((dependency, index) => {
                const civilData =
                  civilMap.get(dependency.attributes.child_uuid) || {};

                const enhancedDependency = {
                  ...dependency,
                  attributes: {
                    ...dependency.attributes,
                    ...civilData,
                  },
                };

                return isLoadingCivils || isLoadingBuildManagement ? (
                  Array.from({ length: filtered.length }).map((_, index) => (
                    <SLDNetworkRowSkeleton key={index} />
                  ))
                ) : (
                  <SLDNetworkDependencyRow
                    key={index}
                    dependency={enhancedDependency}
                  />
                );
              });
            })()
          ) : (
            <Empty dataName="Network Dependencies" />
          )}
        </Table.BodyRender>
      </Table>
    </>
  );
}

export default SLDNetworkDependency;
