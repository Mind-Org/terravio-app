import styled, { css } from "styled-components";
import { media } from "../styles/MediaQueries";

const Heading = styled.h1`
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 1.8rem;
      font-weight: 600;
    `}

  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 1.7rem;
      font-weight: 600;

      svg {
        vertical-align: middle;
        margin-right: 1rem;
      }
    `}
    
  ${(props) =>
    props.as === "h3" &&
    css`
      font-size: 1.5rem;
      font-weight: 500;
    `}

  ${(props) =>
    props.as === "h4" &&
    css`
      font-size: 1.2rem;
      font-weight: 500;
    `}

  ${(props) =>
    props.as === "h5" &&
    css`
      font-size: 1rem;
      font-weight: 500;
    `}

  ${(props) =>
    props.type === "vm-header-accord" &&
    css`
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
    `}

  ${(props) =>
    props.type === "vm-h4" &&
    css`
      font-size: 1.1rem;
      font-weight: 600;
    `}  



  ${(props) =>
    props.type === "vm-h4-feature-child" &&
    css`
      font-size: 1.1rem;
      font-weight: 600;
      text-transform: uppercase;
      padding-bottom: 5px;
      color: var(--color-blue-400);
    `}    

  ${(props) =>
    props.as === "child-feature-detail" &&
    css`
      font-size: 1.2rem;
      font-weight: 500;
      display: grid;
      gap: 0.5rem;
    `}

    
  ${(props) =>
    props.type === "h1-style-2" &&
    css`
      font-size: 1.8rem;
      font-weight: 600;
      margin-bottom: 0px;
      vertical-align: middle;
    `}


  ${(props) =>
    props.type === "vm-h5" &&
    css`
      font-size: 1rem;
      font-weight: 600;
    `}

  ${(props) =>
    props.type === "login-heading" &&
    css`
      font-size: 1.8rem;
      font-weight: 600;
      text-align: center;
      color: var(--color-grey-0);
      @media (max-width: ${media.md}) {
        font-size: 1.6rem;
      }
    `}    
    
  line-height: 1.4;
`;

export default Heading;
