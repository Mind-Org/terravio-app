import { useState } from "react";
import styled from "styled-components";
import { FaBars } from "react-icons/fa6";

const ColumnVisibleWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: flex-end;
`;

const ColumnVisibleIcon = styled.div`
  position: relative;
  cursor: pointer;
  width: 24px;

  svg {
    width: 24px;
    height: 24px;
    color: var(--color-grey-600);
    vertical-align: middle;
  }
`;

const ColumnVisibleDropdown = styled.div`
  position: absolute;
  top: 4.5rem;
  right: 0; /* Aligns dropdown to the right edge of the icon */
  width: 200px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  display: ${(props) => (props.$isVisible ? "block" : "none")};
  z-index: 10;
`;

const ColumnVisibleList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const ColumnVisibleItem = styled.li`
  display: flex;
  align-items: center;
  padding: 8px;
  border-radius: 5px;
  transition: background 0.2s;
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }

  p {
    font-size: 11px;
    color: black;
  }
`;

export function ColumnVisibilityMenu() {
  const [showColumnVisibles, setShowColumnVisibles] = useState(false);

  const ColumnVisibles = [
    {
      id: 1,
      column: "Job_Pack_ID",
    },
    {
      id: 2,
      column: "Job_Pack_Status",
    },
    {
      id: 3,
      column: "structure",
    },
  ];
  return (
    <ColumnVisibleWrapper>
      <ColumnVisibleIcon>
        <FaBars onClick={() => setShowColumnVisibles(!showColumnVisibles)} />
      </ColumnVisibleIcon>

      <ColumnVisibleDropdown $isVisible={showColumnVisibles}>
        <ColumnVisibleList>
          {ColumnVisibles.length > 0 ? (
            ColumnVisibles.map((col) => (
              <ColumnVisibleItem key={col.id}>
                <p>{col.column}</p>
              </ColumnVisibleItem>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "gray" }}>
              No new ColumnVisibles
            </p>
          )}
        </ColumnVisibleList>
      </ColumnVisibleDropdown>
    </ColumnVisibleWrapper>
  );
}

export default ColumnVisibilityMenu;
