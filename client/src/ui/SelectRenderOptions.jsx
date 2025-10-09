// used for Select components like CreateCivilForm.jsx
export const SelectRenderOptions = ({
  data,
  placeholder,
  useValueAsValue = false,
}) => {
  return (
    <>
      {placeholder && <option value="">{placeholder}</option>}
      {Object.entries(data || {}).map(([key, value]) => (
        <option key={key} value={useValueAsValue ? value : key}>
          {value}
        </option>
      ))}
    </>
  );
};
