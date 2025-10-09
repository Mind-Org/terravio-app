import React from "react";
import Heading from "../../ui/Heading";
import {
  ChildInformation,
  RFICardStack,
  CardStackContent,
} from "../civils/CivilStyles";
import { SubItemArrow } from "../../styles/FeatureRowStyles";
import AttachmentSection from "../civils/AttachmentSection";
import Empty from "../../ui/Empty";
import BlRowDataRaised from "./BlRowDataRaised";

function BlockageRowRaised({ data, getDisplayValue }) {
  const sub_child_features_raised = data;

  if (!sub_child_features_raised.length) return false;
  return (
    <>
      <Heading type="vm-h4">Raised</Heading>
      <RFICardStack type="card-vm-expanded">
        <CardStackContent
          type={
            sub_child_features_raised.length > 0
              ? "card-with-attachments"
              : "card-with-no-attachments"
          }
        >
          {sub_child_features_raised.length > 0 ? (
            sub_child_features_raised.map((sub_child, index) => {
              return (
                <React.Fragment key={index}>
                  <ChildInformation type="sub-child-content">
                    <SubItemArrow className="subitem-arrow-component" />
                    <BlRowDataRaised
                      sub_child={sub_child}
                      index={index}
                      getDisplayValue={getDisplayValue}
                    />
                  </ChildInformation>
                  {sub_child.attachmentInfos.length > 0 ? (
                    <AttachmentSection
                      type="children"
                      attachmentInfos={sub_child.attachmentInfos}
                    />
                  ) : (
                    <Empty dataName="Attachments" />
                  )}
                </React.Fragment>
              );
            })
          ) : (
            <Empty dataName="Blockages Survey Form" />
          )}
        </CardStackContent>
      </RFICardStack>
    </>
  );
}

export default BlockageRowRaised;
