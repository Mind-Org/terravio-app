import styled from "styled-components";
import { shimmer } from "../styles/GlobalStyles";

const SkeletonBox = styled.div`
  background-color: var(--color-grey-100);
  border-radius: 4px;
  width: ${({ width }) => width || "100%"};
  height: ${({ height }) => height || "20px"};
  margin-bottom: ${({ $marginBottom }) => $marginBottom || "0"};

  background: linear-gradient(
    90deg,
    var(--color-grey-400) 25%,
    var(--color-grey-100) 50%,
    var(--color-grey-400) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
  opacity: 0.7;
  border: none !important;
`;

function ShimmerLoader({ width, height }) {
  return <SkeletonBox width={width} height={height} />;
}
export default ShimmerLoader;
