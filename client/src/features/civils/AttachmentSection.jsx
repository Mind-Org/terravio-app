import {
  FullCardContainer,
  Attachments,
  AttachmentItem,
  ImgFileContainer,
  ImgItem,
  Img,
  FileNameOverlay,
  DownloadItem,
  FileIcon,
} from "./CivilStyles";
import { MdArchive, MdInsertDriveFile, MdPictureAsPdf } from "react-icons/md";
import Heading from "../../ui/Heading";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { useState } from "react";
import SpinnerMini from "../../ui/SpinnerMini";
import { TiAttachment } from "react-icons/ti";

function AttachmentSection({ attachmentInfos, type = "polygon" }) {
  const [loadedImages, setLoadedImages] = useState({});

  // Initialize Fancybox with custom options
  const fancyboxOptions = {
    Toolbar: {
      display: {
        left: ["infobar"],
        middle: [
          "zoomIn",
          "zoomOut",
          "rotateCCW",
          "rotateCW",
          "flipX",
          "flipY",
        ],
        right: ["download", "thumbs", "close"],
      },
    },
    Thumbs: {
      type: "classic",
    },
    on: {
      init: () => {
        // Custom initialization if needed
      },
    },
  };

  const handleImageClick = (e, url) => {
    e.preventDefault();
    Fancybox.show(
      attachmentInfos
        .filter((attachment) => attachment.contentType?.startsWith("image/"))
        .map((attachment) => ({
          src: attachment.url,
          type: "image",
          caption: attachment.name || `attachment-${attachment.id}`,
          downloadUrl: attachment.url, // For download button
        })),
      {
        ...fancyboxOptions,
        startIndex: attachmentInfos.findIndex(
          (attachment) => attachment.url === url
        ),
      }
    );
  };

  const handleImageLoad = (attachmentId) => {
    setLoadedImages((prev) => ({ ...prev, [attachmentId]: true }));
  };

  return (
    <FullCardContainer type={type}>
      <Heading type="vm-h4">
        Attachments ({attachmentInfos.length}) <TiAttachment size={13} />
      </Heading>
      <Attachments
        type={
          type === "children" ? "children-attachments" : "polygon-attachments"
        }
      >
        {attachmentInfos.length > 0
          ? attachmentInfos.map((attachment) => {
              const attachmentUrl = `${attachment.url}`;
              const fileType = attachment.contentType || "";
              const fileName = attachment.name || `attachment-${attachment.id}`;
              const isImageLoaded = loadedImages[attachment.id] || false;

              return (
                <AttachmentItem key={attachment.id}>
                  {fileType.startsWith("image/") ? (
                    <ImgFileContainer
                      onClick={(e) => handleImageClick(e, attachmentUrl)}
                      data-fancybox="gallery"
                      data-src={attachmentUrl}
                    >
                      <ImgItem>
                        {!isImageLoaded && <SpinnerMini />}
                        <Img
                          src={attachmentUrl}
                          alt={fileName}
                          title={fileName}
                          style={{ display: isImageLoaded ? "block" : "none" }}
                          onLoad={() => handleImageLoad(attachment.id)}
                          onError={() => handleImageLoad(attachment.id)} //
                        />
                      </ImgItem>
                      {/* <FileNameOverlay>{fileName}</FileNameOverlay> */}
                    </ImgFileContainer>
                  ) : (
                    <DownloadItem
                      href={attachmentUrl}
                      target={
                        fileType.startsWith("application/pdf")
                          ? "_blank"
                          : "_self"
                      }
                      download={!fileType.startsWith("application/pdf")}
                      title={fileName}
                    >
                      <FileIcon>
                        {fileType.includes("pdf") ? (
                          <MdPictureAsPdf />
                        ) : fileType.includes("zip") ? (
                          <MdArchive />
                        ) : (
                          <MdInsertDriveFile />
                        )}
                      </FileIcon>
                      <FileNameOverlay>{fileName}</FileNameOverlay>
                    </DownloadItem>
                  )}
                </AttachmentItem>
              );
            })
          : ""}
      </Attachments>
    </FullCardContainer>
  );
}

export default AttachmentSection;
