import styled from "styled-components";

export const ExpandableSection = styled.div`
  max-height: ${({ $isExpanded }) => ($isExpanded ? "1000px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
`;

export const ExpandContent = styled.div`
  display: grid;
  border-top: 1px solid rgba(0, 0, 0, 0.063);
  gap: 15px;

  background-color: var(--color-grey-100);
  padding: 10px 10px 0;
  margin-bottom: 10px;
  border-radius: 10px;

  span {
    font-size: 1rem;
  }
`;

export const ExpandChildInner = styled.div`
  display: grid;
  align-content: start;
  gap: 10px;
`;
