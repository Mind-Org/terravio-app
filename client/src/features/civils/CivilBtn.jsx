import { Link } from "react-router-dom";
import styled from "styled-components";

const BtnDefault = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  font-size: 1.8rem;
  color: var(--color-blue-900);
  line-height: 0;
  background: none;
  outline: none;
`;

export function CivilBtn({ id, children, to, title, onClick }) {
  if (to)
    return (
      <Link to={to} target="_blank" title={title}>
        {children}
      </Link>
    );

  if (onClick)
    return (
      <BtnDefault onClick={onClick} title={title}>
        {children}
      </BtnDefault>
    );

  return (
    <a href={id} target="_blank" title={title} rel="noreferrer">
      {children}
    </a>
  );
}
