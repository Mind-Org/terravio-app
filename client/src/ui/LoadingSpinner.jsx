import styled from "styled-components";

export const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f5f5f5;
`;

export const LoadingText = styled.p`
  margin-top: 1rem;
  font-size: 1rem;
  color: #666;
`;

export default LoadingContainer;
