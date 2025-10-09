import styled from "styled-components";

export const Input = styled.input`
  width: 100%;
  max-width: 100%;
  border-radius: 5px;
  border: 1px solid var(--color-grey-300);
  outline: none;
  background: transparent;
  padding: 0rem 0.1rem;
  font-size: inherit;
  color: inherit;
  text-align: ${({ type }) => (type === "number" ? "right" : "inherit")};
  height: 2.5rem;
`;

export const Textarea = styled.textarea`
  width: 100%;
  border-radius: 5px;
  border: 1px solid var(--color-grey-300);
  outline: none;
  background: transparent;
  padding: 0.5rem;
  font-size: inherit;
  color: inherit;
  text-align: inherit;
  resize: none;
  overflow-wrap: break-word;
  white-space: normal;
  word-break: auto-phrase;
  vertical-align: top;
  box-sizing: border-box;
`;

export const Select = styled.select`
  width: 100%;
  border-radius: 5px;
  border: 1px solid var(--color-grey-300);
  outline: none;
  background: transparent;
  padding: 0rem;
  font-size: inherit;
  color: inherit;
  text-align: inherit;
  vertical-align: top;
  height: 2.5rem;
`;

export const EditableDiv = styled.div`
  cursor: pointer;
  width: 100%;
  padding: 0.5rem;
  min-height: 2.5rem;
  vertical-align: top;
  overflow-wrap: break-word;
  white-space: normal;
  word-break: auto-phrase;
  box-sizing: border-box;
  &:hover {
    background-color: var(--color-grey-50);
    border-radius: 4px;
  }
`;
