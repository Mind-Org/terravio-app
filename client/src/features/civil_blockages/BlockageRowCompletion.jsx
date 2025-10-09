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
import BlRowDataCompletion from "./BlRowDataCompletion";
import RelatedCostTrackerForSurveyForm from "../cost_tracker/RelatedCostTrackerForSurveyForm";
import { formatGlobalIDToUpperCaseWithBrackets } from "../../utils/helpers";

function BlockageRowCompletion({ data, getDisplayValue }) {
  const sub_child_features_completion = data;

  if (!sub_child_features_completion.length) return false;
  return (
    <>
      <Heading type="vm-h4">Completion</Heading>
      <RFICardStack type="card-vm-expanded">
        <CardStackContent
          type={
            sub_child_features_completion.length > 0
              ? "card-with-attachments"
              : "card-with-no-attachments"
          }
        >
          {sub_child_features_completion.length > 0 ? (
            sub_child_features_completion.map((sub_child, index) => {
              const formattedGlobalID = formatGlobalIDToUpperCaseWithBrackets(
                sub_child.GlobalID.toUpperCase()
              );
              return (
                <React.Fragment key={index}>
                  <ChildInformation type="sub-child-content" $index={index}>
                    <SubItemArrow className="subitem-arrow-component" />
                    <BlRowDataCompletion
                      sub_child={sub_child}
                      index={index}
                      getDisplayValue={getDisplayValue}
                    />
                    <RelatedCostTrackerForSurveyForm
                      formattedGlobalID={formattedGlobalID}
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

export default BlockageRowCompletion;
