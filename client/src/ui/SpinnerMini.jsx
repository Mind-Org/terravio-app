import styled, { keyframes } from "styled-components";
import { BiLoaderAlt } from "react-icons/bi";

const rotate = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const SpinnerMini = styled(BiLoaderAlt)`
  width: 3rem;
  height: 3rem;
  color: ${({ theme }) => theme?.colors?.primary || "#007bff"};
  animation: ${rotate} 1.2s infinite linear, ${pulse} 2s infinite ease-in-out;
  display: block;
  margin: 0 auto;
`;

export default SpinnerMini;
