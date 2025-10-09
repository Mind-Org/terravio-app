import styled, { css } from "styled-components";
import { HiOutlineCloudDownload } from "react-icons/hi";
import { getColorCivilStatus, priorities } from "../../styles/Statuses";
import { media } from "../../styles/MediaQueries";

export const RFICard = styled.div`
  display: grid;
  grid-template-columns: 4fr 1fr;
  height: auto;
  padding: 16px;
  border-radius: 8px;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-left: 6px solid ${({ $status }) => getColorCivilStatus($status)};
  gap: 7px;
  padding-bottom: 0;

  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  .expandable-section {
    grid-column: span 2; /* This makes it span across both columns */
  }

  @media screen and (max-width: 800px) {
    grid-template-columns: repeat(1, 1fr);
    gap: 20px;
  }
`;

export const RFICardStack = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 1.1rem;
  font-weight: 500;
  ${(props) =>
    props.type === "card-container-left" &&
    css`
      align-items: flex-start;
      gap: 10px;
    `}

  ${(props) =>
    props.type === "card-container-right" &&
    css`
      align-items: flex-end;
      gap: 10px;
    `}

  ${(props) =>
    props.type === "card-vm-expanded" &&
    css`
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
      padding-bottom: 10px;
      gap: 5px;
      margin-bottom: 5px;

      &:last-child {
        border-bottom: none;
      }
    `}
`;

export const CardStackContent = styled.div`
  width: 100%;
  ${(props) =>
    props.type === "card-stack" &&
    css`
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 15px;
    `}

  ${(props) =>
    props.type === "card-stack-expander" &&
    css`
      width: 100%;
      display: grid;
      grid-column: span 2;
      border-top: 1px solid rgba(0, 0, 0, 0.063);
      padding: 5px;
      margin-top: 5px;

      p strong {
        font-size: 0.9rem;
        text-align: center;
      }
    `}

  ${(props) =>
    props.type === "sld-stack-expander" &&
    css`
      width: 100%;
      display: grid;
      grid-column: span 2;
      border-bottom: 2px inset rgba(0, 0, 0, 0.5);
      border-top: 2px solid rgba(0, 0, 0, 0.2);
      padding: 5px;

      background: linear-gradient(
        to bottom,
        var(--color-grey-200),
        var(--color-grey-300),
        var(--color-grey-400)
      );
      p strong {
        font-size: 1rem;
      }
    `}

  ${(props) =>
    props.type === "card-with-attachments" &&
    css`
      display: grid;
      grid-template-columns: 4fr 1fr;
      gap: 5px;
      row-gap: 10px;

      p strong {
        font-size: 1.1rem;
      }
    `}    

  ${(props) =>
    props.type === "card-with-no-attachments" &&
    css`
      display: grid;
      border: 1px solid rgba(0, 0, 0, 0.063);
      border-radius: 8px;
      background-color: var(--color-grey-200);
    `}

  ${(props) =>
    props.type === "card-overview" &&
    css`
      font-size: 1.1rem;
    `}

  ${(props) =>
    props.type === "child-survey-form-info" &&
    css`
      display: grid;
      grid-template-columns: repeat(2, 1fr); /* Default 3 columns */
      font-size: 1rem;
      padding: 5px;
      gap: 10px; /* Consistent gap */
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 5px;
      background-color: ${() => {
        if (props.$field_type === 1) return "var(--color-green-100)";
        if (props.$field_type === 2) return "var(--color-indigo-100)";
        if (props.$field_type === 3) return "var(--color-blue-200)";

        if (props.$field_reinstatement === true) {
          return "var(--color-yellow-200)";
        }
        if (props.$blockage_container === true) {
          return "var(--color-blue-200)";
        }
        return "var(--color-yellow-100)";
      }};

      @media screen and (max-width: ${media.md}) {
        grid-template-columns: repeat(1, 1fr); /* 1 columns on medium screens */
      }

      @media screen and (max-width: ${media.sm}) {
        grid-template-columns: 1fr; /* Single column on small screens */
      }

      div {
        display: grid;
        grid-template-columns: 2fr 2fr; /* Label and value layout */
        padding: 5px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        align-items: flex-start;

        &:nth-last-child(-n + 2) {
          border-bottom: none;
        }

        p {
          margin: 0;
          font-size: 0.95rem;

          strong {
            font-weight: 600;
            color: var(--color-grey-600);
          }

          span {
            color: var(--color-red-600); /* Highlight "Not set" */
          }
        }
      }
    `}  

  div {
    ${(props) =>
      props.type === "card-stack-full" &&
      css`
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        grid-auto-rows: minmax(40px, auto); /* Ensures uniform row heights */
        align-items: stretch; /* Aligns text properly */
        font-size: 1rem;
        gap: 10px;

        @media screen and (max-width: ${media.md}) {
          gap: 20px;
        }
      `}

    & p {
      strong {
        color: var(--color-blue-700);
      }
    }
  }

  p {
    font-size: 1.1rem;
    font-weight: 500;

    /* line-height: 2rem; */

    strong {
      font-weight: 600;
      color: var(--color-grey-500);
      line-height: 1.4rem;
      display: block;

      white-space: "nowrap";
      overflow: "hidden";
      text-overflow: "ellipsis";
      min-height: "40px";
    }

    & svg {
      width: 1.3rem;
      height: 1.3rem;
      color: var(--color-red-pure);
      transition: all 0.3s;
      vertical-align: middle;
    }
    & span {
      font-size: 1rem;
      color: var(--color-red-pure);
    }
  }

  hr {
    margin: 0px 10px;
    flex-shrink: 0;
    border-width: 0px thin 0px 0px;
    border-style: solid;
    border-color: rgba(0, 0, 0, 0.12);
    height: auto;
    align-self: stretch;
  }
`;
CardStackContent.defaultProps = {
  type: "card-stack",
};

export const RFIPriority = styled.h2`
  font-size: 1.3rem;
  font-weight: 500;
  text-transform: uppercase;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  min-width: 4.5rem;
  border-radius: 4px;
  ${(props) => priorities[props.$priority]}
`;
RFIPriority.defaultProps = {
  $priority: "primary",
};

export const RFIHeading = styled.h1`
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 1.6rem;
    `}
  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 1.4rem;
      font-weight: 600;
    `}
  ${(props) =>
    props.as === "h3" &&
    css`
      font-size: 1.3rem;
      font-weight: 500;
      color: var(--color-vm-color);
    `}
  ${(props) =>
    props.as === "h4" &&
    css`
      font-size: 1.2rem;
    `}
`;
export const RFICardStackRight = styled.div`
  ${(props) =>
    props.type === "card-stack-r-lbl" &&
    css`
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 10px;
    `}

  ${(props) =>
    props.type === "card-stack-r-skeleton" &&
    css`
      display: grid;
      grid-template-columns: repeat(1, 4fr);
      gap: 5px;
      width: 50%;

      div {
        // div for buttons
        display: flex;
        gap: 10px;
        width: 100%;
        flex-direction: row-reverse;
        align-items: flex-start;
      }
    `}
  ${(props) =>
    props.type === "card-stack-r-btn" &&
    css`
      display: grid;
      grid-template-columns: repeat(1, 4fr);
      gap: 5px;
      width: 100%;

      div {
        // div for buttons
        display: flex;
        gap: 10px;
        grid-column: 2 / span 1;
        width: 100%;
        flex-direction: row-reverse;
        align-items: flex-start;
      }

      div :nth-child(1) {
        order: 4;
      }
      div :nth-child(2) {
        order: 3;
      }
      div :nth-child(3) {
        order: 2;
      }
      div :nth-child(4) {
        order: 1;
      }
    `}
  a {
    svg {
      font-size: 2rem;
      color: var(--color-vm-color);
    }
  }
  button:focus {
    outline: none;
  }
  button:has(svg) {
    font-size: 2rem;
    color: var(--color-vm-color);
    line-height: 0;
    border: none;
    background: none;
    outline: none;
  }
`;

export const ToggleSwitchElement = styled.div`
  & :nth-child(1) {
    order: unset !important;
  }
  button:has(svg) {
    display: flex;
    align-items: center;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    color: var(--color-vm-color);
  }
`;

export const ActiveLabel = styled.span`
  font-weight: bold;
`;

export const FullCardContainer = styled.div`
  display: grid;

  ${(props) =>
    props.type === "polygon" &&
    css`
      width: 100%;
      grid-column: span 2;
      border-top: 1px solid rgba(0, 0, 0, 0.063);
      padding-top: 10px;
    `}

  ${(props) =>
    props.type === "children" &&
    css`
      align-content: start;
      padding: 5px;
      border: 1px solid rgba(0, 0, 0, 0.063);
      border-radius: 5px;
      background-color: var(--color-grey-200);
    `}
`;

export const Attachments = styled.ul`
  padding-top: 5px;
  margin: 0;
  gap: 5px;
  ${(props) =>
    props.type === "polygon-attachments" &&
    css`
      display: flex;
      /* grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      grid-auto-flow: row; */
      flex-wrap: wrap;
    `}

  ${(props) =>
    props.type === "children-attachments" &&
    css`
      display: flex;
      /* justify-content: flex-start; */
      align-items: center;
      flex-wrap: wrap;

      li {
        /* border-bottom: 1px solid rgba(0, 0, 0, 0.2); */
        padding-bottom: 0px;
      }
      li:last-child {
        border-bottom: none;
      }
    `}
`;

export const AttachmentItem = styled.li`
  ${(props) =>
    props.type === "polygon-attachments-item" &&
    css`
      text-align: left;
      border: 1px solid white;
      border-radius: 4px;
      margin-bottom: 2px;
      padding: 2px;
      transition: 0.25s;
      gap: 5px; /* Space between icon/image and file name */

      &:hover {
        background: rgba(0, 0, 0, 0.05);
        /* width: 100%; */
      }
    `}

  ${(props) =>
    props.type === "children-attachments-item" &&
    css`
      display: flex;
      justify-content: flex-start;
      align-items: center;
      position: relative;
      text-decoration: none;
      width: 100%;
      box-sizing: border-box;
    `}

  img {
    filter: brightness(0.7); /* Adjust brightness here */
    transition: filter 0.3s;
  }

  &:hover {
    img {
      filter: brightness(1.2); /* Even brighter on hover */
    }
    background: rgba(0, 0, 0, 0.05);
    /* width: 100%; */
    border-radius: 5px;
    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
  }
`;

export const ImgItem = styled.div`
  display: flex;
  align-items: center;
  background: var(--color-grey-100);
  padding: 0;
  border-radius: 5px;
  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  gap: 5px;
  width: 30px;
  height: 30px;
`;

export const ImgFileContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
`;

export const Img = styled.img`
  display: block;
  width: 30px; /* Fixed width for images */
  height: 30px;
  object-fit: cover;
  border-radius: 4px;
`;

export const FileIcon = styled.span`
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  /* background: var(--color-grey-200); Grey background for non-image files */

  svg {
    width: 20px;
    height: 20px;
    color: var(--color-vm-color);
  }
`;

export const FileNameOverlay = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-grey-700);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px; /* Limit filename width */
`;

export const DownloadItem = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-size: 1rem;
  color: var(--color-blue-500);
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: var(--color-blue-700);
  }
`;
export const DownloadIcon = styled(HiOutlineCloudDownload)`
  font-size: 24px;
  color: var(--color-vm-color);
`;

export const DownloadButton = styled.button`
  position: absolute;
  bottom: 20px;
  right: 30px;
  background: rgba(0, 0, 0, 0.6);
  border: none;
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.8);
  }
`;

export const LightboxOverlay = styled.div`
  display: ${({ $show }) => ($show ? "flex" : "none")};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const LightboxImage = styled.img`
  max-width: 90%;
  max-height: 90%;
  border-radius: 5x;
`;

export const CloseButton = styled.span`
  position: absolute;
  top: 20px;
  right: 30px;
  font-size: 30px;
  color: white;
  cursor: pointer;
`;

export const ChildInformation = styled.div`
  padding: 5px;
  border-radius: 5px;
  background-color: var(--color-grey-200);
  display: grid;
  gap: 10px;
  align-content: flex-start;

  ${(props) =>
    props.type === "child-content" &&
    css`
      font-size: 1rem;
      padding: 0px;
      gap: 0; /* No gaps to keep alignment clean */
      grid-template-columns: auto 1fr; /* First column auto, second column flexible */
      border: 1px solid rgba(0, 0, 0, 0.2); /* Borders for each cell */

      div {
        display: flex;
        align-items: center;
        padding: 5px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.2); /* Borders for each cell */
        border-left: 1px solid rgba(0, 0, 0, 0.2);
      }
    `}

  ${(props) =>
    props.type === "sub-child-content" &&
    css`
      font-size: 1rem;
      position: relative;
      margin-left: 20px;
      border: none;
      gap: 5px;

      hr {
        border-width: 1px thin 0px 0px;
        border-style: solid;
        border-color: rgba(0, 0, 0, 0.12);
      }
    `}

  @media screen and (max-width: ${media.lg}) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export const FullCardContainerContent = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
`;

export const SummaryContent = styled.div`
  padding-top: 5px;
  margin: 0;
  gap: 5px;
  ${(props) =>
    props.type === "summary_content" &&
    css`
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-auto-flow: row;
    `}
`;

export const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 10px; /* Match the height of ProgressBar to avoid layout shift */
  width: 100%;
`;

export const FilterArea = styled.div`
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(1, 1fr);
  width: 100%;
  @media screen and (min-width: ${media.md}) {
    grid-template-columns: repeat(3, 1fr);
    width: initial;
  }
  @media screen and (max-width: ${media.lg}) {
    grid-template-columns: repeat(2, 1fr);
    width: 100%;
  }
`;
