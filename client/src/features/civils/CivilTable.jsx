import Table from "../../ui/Table";

import Pagination from "../../ui/Pagination";
import Empty from "../../ui/Empty";
import { useCivils } from "./useCivils";
import CivilRow from "./CivilRow";
import CivilRowSkeleton from "./CivilRowSkeleton";

function CivilTable() {
  const {
    civils,
    isLoading,
    isFetching,
    totalPolygonCount,
    domainMappings,
    domainMapPolygon,
  } = useCivils();

  // console.log("civils", civils);

  // Placeholder loading skeleton rows
  if (isLoading || isFetching)
    return (
      <>
        <Table.Footer>
          <Pagination count={totalPolygonCount} />
        </Table.Footer>
        <Table role="civil-cards">
          {Array.from({ length: 3 }).map((_, index) => (
            <CivilRowSkeleton key={index} />
          ))}
        </Table>
      </>
    );

  return (
    <>
      <Table.Footer>
        <Pagination count={totalPolygonCount} />
      </Table.Footer>
      <Table role="civil-cards">
        {civils.length > 0 ? (
          civils.map((civil) => (
            <CivilRow
              civil={civil}
              key={civil.GlobalID}
              domainMap={{
                domainMapPolygon,
                domainMappings,
              }}
            />
          ))
        ) : (
          <Empty dataName="civils" />
        )}
      </Table>
      {civils.length > 0 && (
        <Table.Footer>
          <Pagination count={totalPolygonCount} />
        </Table.Footer>
      )}
    </>
  );
}

export default CivilTable;
