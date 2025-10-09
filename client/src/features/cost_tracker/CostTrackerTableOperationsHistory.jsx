import { useSearchParams } from "react-router-dom";
import TableOperations from "../../ui/TableOperations";
import FilterBy from "../../ui/FilterBy";
import { RiFilterOffLine } from "react-icons/ri";
import { IoFilterOutline } from "react-icons/io5";
import { SearchContainer, SearchIcon, SearchInput } from "../../ui/SearchInput";
import { CivilBtn } from "../civils/CivilBtn";
import { useCostTrackerFilters } from "./useCostTrackerFilters";
import {
  civilStatusMap,
  vmk_civils_crew,
  vmk_commercial_status,
} from "../../data/data-vm-mapping";
import { ContainerControls, FilterAreaTracker } from "./CostTrackerStyles";

function CostTrackerTableOperationsHistory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    crews,
    crewsCounts,
    oltNames,
    commercialStatus,
    commercialStatusCounts,
    jobStatuses,
    jobStatusCounts,
    isLoading,
  } = useCostTrackerFilters();

  function handleSearch(field, value) {
    if (value) {
      searchParams.set(field, value);
    } else {
      searchParams.delete(field);
    }
    searchParams.delete("page");
    setSearchParams(searchParams);
  }

  function handleClearFilters() {
    searchParams.delete("job_pack_id");
    searchParams.delete("license_number");
    searchParams.delete("civils_crew");
    searchParams.delete("job_status");
    searchParams.delete("olt_name");
    searchParams.delete("commercial_status");
    searchParams.delete("sortBy");
    searchParams.delete("page");
    setSearchParams(searchParams);
  }

  // Civils Crew options
  const crewOptions = isLoading
    ? [{ value: "all", label: "Loading crews..." }]
    : [
        { value: "all", label: `All Crews (${crews.length})` },
        ...crews.map((crew) => ({
          value: String(crew),
          label: `${vmk_civils_crew[crew] || crew} (${crewsCounts[crew]})`,
        })),
      ];

  // OLT Name options
  const oltNameOptions = isLoading
    ? [{ value: "all", label: "Loading OLT names..." }]
    : [
        { value: "all", label: `All OLT Names (${oltNames.length})` },
        ...oltNames.map((name) => ({
          value: name,
          label: name,
        })),
      ];

  // Commercial Status options
  const commercialStatusOptions = isLoading
    ? [{ value: "all", label: "Loading Commercial Status..." }]
    : [
        {
          value: "all",
          label: `All Commercial Status (${commercialStatus.length})`,
        },
        ...commercialStatus.map((status) => ({
          value: status,
          label: `${vmk_commercial_status[status] || status} (${
            commercialStatusCounts[status]
          })`,
        })),
      ];

  // Cost Tracker - Job_Pack_Status options
  const jobStatusOptions = isLoading
    ? [{ value: "all", label: "Loading Status..." }]
    : [
        { value: "all", label: `All Job Pack Status (${jobStatuses.length})` },
        ...jobStatuses.map((job_status) => ({
          value: String(job_status),
          label: `${civilStatusMap[job_status] || job_status} (${
            jobStatusCounts[job_status]
          })`,
        })),
      ];

  return (
    <>
      <ContainerControls>
        <CivilBtn title="Clear Filters" onClick={handleClearFilters}>
          <RiFilterOffLine />
        </CivilBtn>
      </ContainerControls>
      <TableOperations>
        <FilterAreaTracker>
          <FilterBy filterField="olt_name" options={oltNameOptions}>
            <IoFilterOutline /> OLT Name
          </FilterBy>
          <FilterBy filterField="civils_crew" options={crewOptions}>
            <IoFilterOutline /> Civils Crew
          </FilterBy>
          <FilterBy
            filterField="commercial_status"
            options={commercialStatusOptions}
          >
            <IoFilterOutline /> Commercial Status
          </FilterBy>
          <FilterBy filterField="job_status" options={jobStatusOptions}>
            <IoFilterOutline /> Civils Status
          </FilterBy>

          <SearchContainer>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search Job Pack ID..."
              value={searchParams.get("job_pack_id") || ""}
              onChange={(e) => handleSearch("job_pack_id", e.target.value)}
            />
          </SearchContainer>
          <SearchContainer>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search License Number..."
              value={searchParams.get("license_number") || ""}
              onChange={(e) => handleSearch("license_number", e.target.value)}
            />
          </SearchContainer>
        </FilterAreaTracker>
      </TableOperations>
    </>
  );
}

export default CostTrackerTableOperationsHistory;
