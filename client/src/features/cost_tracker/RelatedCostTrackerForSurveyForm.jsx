import CostTrackerRelatedFromSurveyForm from "./CostTrackerRelatedFromSurveyForm";
import Heading from "../../ui/Heading";

function RelatedCostTrackerForSurveyForm({ formattedGlobalID }) {
  const usersAuth = localStorage.getItem("usersAuthCT");

  if (!usersAuth) return null;
  return (
    <>
      <Heading type="vm-h4">Cost Tracker Items</Heading>
      <CostTrackerRelatedFromSurveyForm GlobalID={formattedGlobalID} />
    </>
  );
}
export default RelatedCostTrackerForSurveyForm;
