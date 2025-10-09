import TableOperations from "../../ui/TableOperations";
import { SearchContainer, SearchIcon, SearchInput } from "../../ui/SearchInput";
import Button from "../../ui/Button";
import { RiAiGenerate, RiFilterOffLine } from "react-icons/ri";
import { FilterAreaTracker } from "../cost_tracker/CostTrackerStyles";
import { CivilBtn } from "../civils/CivilBtn";
import { useSLDContext } from "../../context/SLDContext";
import { useSearchParams } from "react-router-dom";
import { ControlContainer } from "../../styles/ReportStyles";
import { RFIBtn } from "../../ui/RFIBtn";
import { IoUnlinkOutline } from "react-icons/io5";
import { VMK_SLD_UPDATE_URL } from "../../utils/constants";

function SLDTableOperations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    oltName,
    labelSearch,
    setLabelSearch,
    isLoading,
    handleInputChange,
    handleGenerateSLD,
    handleLabelSearchChange,
    handleLabelSearch,
  } = useSLDContext();

  function handleClearFilters() {
    searchParams.delete("olt_name");
    setSearchParams(searchParams);
    setLabelSearch("");
  }

  return (
    <>
      <TableOperations type="sld-tbl-operations">
        <FilterAreaTracker type="sld-table-operations">
          <CivilBtn title="Clear Filters" onClick={handleClearFilters}>
            <RiFilterOffLine />
          </CivilBtn>
          <SearchContainer type="sld">
            <label htmlFor="olt-search">OLT</label>
            <SearchInput
              id="olt-search"
              type="text"
              placeholder="OLT Number"
              maxLength={3}
              value={oltName}
              onChange={handleInputChange}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading && oltName) {
                  handleGenerateSLD();
                }
              }}
            />
            <Button
              onClick={handleGenerateSLD}
              disabled={isLoading || !oltName}
            >
              <RiAiGenerate size={17} />
              {isLoading ? "Loading..." : "Generate"}
            </Button>
          </SearchContainer>
          <SearchContainer>
            <SearchIcon />
            <SearchInput
              id="label-search"
              type="text"
              placeholder="Search Label"
              value={labelSearch}
              onChange={handleLabelSearchChange}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading && labelSearch) {
                  handleLabelSearch();
                }
              }}
            />
          </SearchContainer>
        </FilterAreaTracker>
        <ControlContainer>
          <RFIBtn
            to={VMK_SLD_UPDATE_URL}
            title="Open VMK SLD Update"
            useButtonStyle={true}
          >
            <IoUnlinkOutline />
            <span>Update VMK SLD</span>
          </RFIBtn>
        </ControlContainer>
      </TableOperations>
    </>
  );
}

export default SLDTableOperations;
