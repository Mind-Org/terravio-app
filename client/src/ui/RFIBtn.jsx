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

const ButtonStyles = `
  background-color: var(--color-blue-910);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 1.2rem;
  transition: all 0.3s;
  text-transform: uppercase;
  cursor: pointer;
  line-height: 0;
  &:hover {
    background-color: var(--color-blue-500);
  }
  span {
    text-transform: uppercase;
  }
`;

// Styled Link component for react-router
const StyledLink = styled(Link)`
  ${ButtonStyles}
  text-decoration: none;
`;

// Styled anchor for external links
const StyledAnchor = styled.a`
  ${ButtonStyles}
  text-decoration: none;
`;

// Styled button for click events
const StyledButton = styled.button`
  ${ButtonStyles}
`;

export function RFIBtn({
  id,
  children,
  to,
  title,
  onClick,
  useButtonStyle = false,
}) {
  // React Router Link
  if (to) {
    if (useButtonStyle) {
      return (
        <StyledLink to={to} target="_blank" title={title}>
          {children}
        </StyledLink>
      );
    } else {
      return (
        <Link to={to} target="_blank" title={title}>
          {children}
        </Link>
      );
    }
  }

  // Button with onClick event
  if (onClick) {
    if (useButtonStyle) {
      return (
        <StyledButton onClick={onClick} title={title}>
          {children}
        </StyledButton>
      );
    } else {
      return (
        <BtnDefault onClick={onClick} title={title}>
          {children}
        </BtnDefault>
      );
    }
  }

  if (useButtonStyle) {
    return (
      <StyledAnchor href={id} target="_blank" title={title} rel="noreferrer">
        {children}
      </StyledAnchor>
    );
  } else {
    return (
      <a href={id} target="_blank" title={title} rel="noreferrer">
        {children}
      </a>
    );
  }
}
