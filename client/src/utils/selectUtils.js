// used for EditableCell.jsx
export const findInitialKey = (value, options) => {
  return Object.keys(options).find((key) => options[key] === value) || "";
};

export const setGetDisplayValue = (placeholder) => (value, options) => {
  const initialKey = findInitialKey(value, options);
  return initialKey ? options[initialKey] : placeholder;
};

export const setGetSelectValue = () => (value, options) => {
  const initialKey = findInitialKey(value, options);
  return value || initialKey || "";
};
