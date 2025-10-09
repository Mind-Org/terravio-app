import { useSearchParams } from "react-router-dom";
import styled from "styled-components";

import TableOperations from "../../ui/TableOperations";
import SortBy from "../../ui/SortBy";
import FilterBy from "../../ui/FilterBy";
import { RiFilterOffLine } from "react-icons/ri";
import { IoFilterOutline } from "react-icons/io5";
import { MdOutlineSortByAlpha } from "react-icons/md";
import { sortOptions } from "./CivilFilterOptions";
import { CivilBtn } from "./CivilBtn";
import { SearchContainer, SearchIcon, SearchInput } from "../../ui/SearchInput";
import CivilFilterBy from "./CivilFilterBy";
import { useOLTNames } from "./useOLTNames";
import { useCivilsStatus } from "../dashboard/useCivilsStatus";
import { useSupervisors } from "./useSupervisors";
import { useCivilsCrew } from "./useCivilsCrew";
import { FilterArea } from "./CivilStyles";

const RFIControls = styled.div`
  display: flex;
  font-size: 2rem;
  color: var(--color-nbi-color);
`;

function CivilTableOperations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { oltNames } = useOLTNames();
  const { civilsStatus } = useCivilsStatus();
  const { supervisors } = useSupervisors();
  const { civils_crews } = useCivilsCrew();

  function handleSearch(e) {
    searchParams.set("job_pack_id", e.target.value);
    setSearchParams(searchParams);
  }

  function handleClearFilters() {
    searchParams.set("civils_status", "all");
    searchParams.delete("olt_name");
    searchParams.delete("sortBy");
    searchParams.delete("job_pack_id");
    searchParams.delete("page");
    searchParams.delete("supervisor");
    searchParams.delete("civils_crew");
    setSearchParams(searchParams);
  }

  // Calculate total Civils Status count dynamically
  const civilStatusTotal = civilsStatus.length;

  const civilStatusOptions = [
    { value: "all", label: `All Statuses (${civilStatusTotal})` },
    ...civilsStatus.map(({ code, label, count }) => ({
      value: code,
      label: `${label} (${count})`,
    })),
  ];

  // Calculate total OLTs
  const oltNamesTotal = Object.entries(oltNames).length;
  // const oltNamesTotal = Object.values(oltNames).reduce(
  //   (sum, count) => sum + count,
  //   0
  // );
  // Generate OLT Name dropdown options
  const oltNamesOptions = [
    { value: "all", label: `All OLT Names (${oltNamesTotal})` },
    ...Object.entries(oltNames)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([name, count]) => ({
        value: name,
        label: `${name} (${count})`,
      })),
  ];
  // Calculate total civils_crews
  const contractorTotal = Object.entries(civils_crews).length;
  const contractorOptions = [
    { value: "all", label: `All Contractors (${contractorTotal})` },
    ...Object.entries(civils_crews).map(([name, count]) => ({
      value: name,
      label: `${name} (${count})`,
    })),
  ];

  // Calculate total supervisors
  const supervisorsTotal = Object.entries(supervisors).length;
  const supervisorOptions = [
    { value: "all", label: `All Supervisors (${supervisorsTotal})` },
    ...Object.entries(supervisors).map(([name, count]) => ({
      value: name,
      label: `${name} (${count})`,
    })),
  ];

  return (
    <>
      <RFIControls>
        <CivilBtn i title="Clear Filters" onClick={handleClearFilters}>
          <RiFilterOffLine />
        </CivilBtn>
      </RFIControls>
      <TableOperations>
        <FilterArea>
          <CivilFilterBy
            filterField="civils_status"
            options={civilStatusOptions}
          >
            <IoFilterOutline /> Civils Status
          </CivilFilterBy>
          <FilterBy filterField="olt_name" options={oltNamesOptions}>
            <IoFilterOutline /> OLT Names
          </FilterBy>
          <SortBy options={sortOptions} label="Sort By">
            <MdOutlineSortByAlpha /> Sort By
          </SortBy>
          <CivilFilterBy filterField="civils_crew" options={contractorOptions}>
            <IoFilterOutline /> Contractors
          </CivilFilterBy>
          <CivilFilterBy filterField="supervisor" options={supervisorOptions}>
            <IoFilterOutline /> Supervisor
          </CivilFilterBy>
        </FilterArea>
        <SearchContainer>
          <SearchIcon />
          <SearchInput
            type="text"
            placeholder="Search Job Pack ID..."
            value={searchParams.get("job_pack_id") || ""}
            onChange={handleSearch}
          />
        </SearchContainer>
      </TableOperations>
    </>
  );
}

export default CivilTableOperations;
