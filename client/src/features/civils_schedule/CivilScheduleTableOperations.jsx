import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import TableOperations from "../../ui/TableOperations";
import FilterBy from "../../ui/FilterBy";
import { RiFilterOffLine } from "react-icons/ri";
import { IoFilterOutline } from "react-icons/io5";
import { SearchContainer, SearchIcon, SearchInput } from "../../ui/SearchInput";
import { CivilBtn } from "../civils/CivilBtn";
import { vmk_civils_crew } from "../../data/data-vm-mapping";
import { useCivilScheduleFilters } from "./useCivilScheduleFilters";
import { FilterArea } from "../civils/CivilStyles";

const ContainerControls = styled.div`
  display: flex;
  font-size: 2rem;
  color: var(--color-nbi-color);
`;

function CivilScheduleTableOperations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { crews, crewsCounts, oltNumber, isLoading } =
    useCivilScheduleFilters();

  function handleSearch(field, value) {
    if (value && value !== "all") {
      searchParams.set(field, value);
    } else {
      searchParams.delete(field);
    }
    setSearchParams(searchParams);
  }

  function handleClearFilters() {
    searchParams.delete("job_pack_id_number");
    searchParams.delete("civils_crew");
    searchParams.delete("olt_number");
    setSearchParams(searchParams);
    console.log("Filters cleared, new searchParams:", searchParams.toString());
  }

  // Civils Crew options
  const crewOptions = isLoading
    ? [{ value: "all", label: "Loading crews..." }]
    : [
        { value: "all", label: `All Crews (${crews.length})` },
        ...crews.map((crew) => ({
          value: crew.civils_crew,
          label: `${
            crew.civils_crew === "Unassigned"
              ? "Unassigned"
              : vmk_civils_crew[crew.civils_crew] || crew.civils_crew
          } (${crewsCounts[crew.civils_crew] || 0})`,
        })),
      ];

  // OLT Name options
  const oltNameOptions = isLoading
    ? [{ value: "all", label: "Loading OLT names..." }]
    : [
        { value: "all", label: `All OLT Names (${oltNumber.length})` },
        ...oltNumber.map((name) => ({
          value: String(name),
          label: `OLT${name}`,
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
        <FilterArea>
          <FilterBy
            filterField="civils_crew"
            options={crewOptions}
            onChange={(value) => handleSearch("civils_crew", value)}
          >
            <IoFilterOutline /> Civils Crew
          </FilterBy>

          <FilterBy
            filterField="olt_number"
            options={oltNameOptions}
            onChange={(value) => handleSearch("olt_number", value)}
          >
            <IoFilterOutline /> OLT Name
          </FilterBy>
          <SearchContainer>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search Job Pack ID..."
              value={searchParams.get("job_pack_id_number") || ""}
              onChange={(e) =>
                handleSearch("job_pack_id_number", e.target.value)
              }
            />
          </SearchContainer>
        </FilterArea>
      </TableOperations>
    </>
  );
}

export default CivilScheduleTableOperations;
