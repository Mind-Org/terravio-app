import { Link } from "react-router-dom";
import Heading from "../../ui/Heading";
import ProgressBar from "../../ui/ProgressBar";
import { useBlockage_CivilStatus } from "../civil_blockages/useBlockage_CivilStatus";
import { useChamber_CivilStatus } from "../civil_chambers/useChamber_CivilStatus";
import { useFibreDuct_CivilStatus } from "../civil_fibre_ducts/useFibreDuct_CivilStatus";
import {
  FullCardContainer,
  FullCardContainerContent,
  CardStackContent,
  SummaryContent,
} from "./CivilStyles";
import { useBlockagesId } from "../civil_blockages/useBlockages";
import { getFormWord } from "../../utils/helpers";
import { useFibreDuctId } from "../civil_fibre_ducts/useFibreDuct";
import { useChambersId } from "../civil_chambers/useChambers";

function SummaryChildOverview({ job_pack_id }) {
  const { fibreDucts } = useFibreDuctId(job_pack_id);
  const { chambers } = useChambersId(job_pack_id);
  const { blockages, isLoading } = useBlockagesId(job_pack_id);

  const totalChild = (childObj) => {
    const totalObj = Object.values(childObj).reduce(
      (acc, value) => acc + value,
      0
    );
    return totalObj > 0 ? totalObj : 0;
  };

  // fibre_ducts
  const {
    civilStatusCounts: fibre_duct_civils_status_count,
    isLoading: isLoadingFibreDuct,
  } = useFibreDuct_CivilStatus(job_pack_id);

  // chambers
  const {
    civilStatusCounts: chamber_civils_status_count,
    isLoading: isLoadingChamber,
  } = useChamber_CivilStatus(job_pack_id);

  // blockages
  const {
    civilStatusCounts: blockage_civils_status_count,
    isLoading: isLoadingBlockage,
  } = useBlockage_CivilStatus(job_pack_id);

  // function for getting the total survey form children under features (fibreDucts, chambers and blockages)
  // attribs for the attributes.sub_child_features_completion, attributes.sub_child_features_raised and attributes.sub_child_features
  const totalSurveyFormChildFn = (featureType) => {
    // Ensure featureType is not null or undefined before accessing properties
    if (featureType && Object.keys(featureType).length > 0) {
      const firstKey = Object.keys(featureType)[0]; // Get the first dynamic key

      if (featureType[firstKey]?.length > 0) {
        return featureType[firstKey].reduce((total, attrib) => {
          const attribs = attrib.attributes;

          if (featureType === blockages) {
            return (
              total +
              attribs.sub_child_features_completion.length +
              attribs.sub_child_features_raised.length
            );
          } else {
            return total + attribs.sub_child_features.length;
          }
        }, 0);
      }
    }
    return 0;
  };

  return (
    <FullCardContainer type="polygon">
      <Heading type="vm-h4">Summary of Civil Status</Heading>
      <FullCardContainerContent>
        <SummaryContent>
          <Heading as="h5">
            Fibre Ducts ({totalChild(fibre_duct_civils_status_count)})
            {` with ${
              isLoading
                ? "(...) form"
                : totalSurveyFormChildFn(fibreDucts) > 0
                ? `(${totalSurveyFormChildFn(fibreDucts)}) ${getFormWord(
                    totalSurveyFormChildFn(fibreDucts)
                  )}`
                : `(0) form`
            } `}
          </Heading>
          <CardStackContent type="card-overview">
            {isLoadingFibreDuct ? (
              <p>Loading...</p>
            ) : (
              <Link to={`/fibre_ducts/${job_pack_id}`}>
                <ProgressBar
                  civilStatusCounts={fibre_duct_civils_status_count}
                />
              </Link>
            )}
          </CardStackContent>
        </SummaryContent>
        <SummaryContent>
          <Heading as="h5">
            Chambers ({totalChild(chamber_civils_status_count)})
            {` with ${
              isLoading
                ? "(...) form"
                : totalSurveyFormChildFn(chambers) > 0
                ? `(${totalSurveyFormChildFn(chambers)}) ${getFormWord(
                    totalSurveyFormChildFn(chambers)
                  )}`
                : `(0) form`
            } `}
          </Heading>
          <CardStackContent type="card-overview">
            {isLoadingChamber ? (
              <p>Loading...</p>
            ) : (
              <Link to={`/chambers/${job_pack_id}`}>
                <ProgressBar civilStatusCounts={chamber_civils_status_count} />
              </Link>
            )}
          </CardStackContent>
        </SummaryContent>
        <SummaryContent>
          <Heading as="h5">
            Blockages ({totalChild(blockage_civils_status_count)})
            {` with ${
              isLoading
                ? "(...) form"
                : totalSurveyFormChildFn(blockages) > 0
                ? `(${totalSurveyFormChildFn(blockages)}) ${getFormWord(
                    totalSurveyFormChildFn(blockages)
                  )}`
                : `(0) form`
            } `}
          </Heading>
          <CardStackContent type="card-overview">
            {isLoadingBlockage ? (
              <p>Loading...</p>
            ) : (
              <Link to={`/blockages/${job_pack_id}`}>
                <ProgressBar civilStatusCounts={blockage_civils_status_count} />
              </Link>
            )}
          </CardStackContent>
        </SummaryContent>
      </FullCardContainerContent>
    </FullCardContainer>
  );
}

export default SummaryChildOverview;
