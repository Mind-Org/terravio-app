import { useSearchParams } from "react-router-dom";
import Select, { DivSelect, Label } from "../../ui/Select";

function CivilFilterBy({ filterField, options, children, ...props }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilter = searchParams.get(filterField) || "all";

  function handleChange(e) {
    const value = e.target.value;
    if (value === "all") {
      searchParams.set(filterField, value);
    } else {
      searchParams.set(filterField, value);
    }
    searchParams.delete("page"); // Reset pagination when changing filters
    setSearchParams(searchParams);
  }

  return (
    <DivSelect>
      <Label>{children}</Label>
      <Select
        id={`filter-by-${filterField}`}
        options={options}
        type="white"
        value={currentFilter}
        onChange={handleChange}
      />
    </DivSelect>
  );
}

export default CivilFilterBy;
