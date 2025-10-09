import {
  RFICard,
  RFICardStack,
  CardStackContent,
  RFICardStackRight,
  ToggleSwitchElement,
} from "./CivilStyles";
import ShimmerLoader from "../../ui/ShimmerLoader";

const CivilRowSkeleton = () => (
  <RFICard>
    <RFICardStack type="card-container-left">
      <CardStackContent>
        <ShimmerLoader width="120px" height="25px" />
        <ShimmerLoader width="150px" height="25px" />
        <hr />
      </CardStackContent>

      <CardStackContent>
        <ShimmerLoader width="80px" height="20px" $marginBottom="10px" />
        <ShimmerLoader width="80px" height="20px" $marginBottom="10px" />
      </CardStackContent>

      <CardStackContent type="card-stack-full">
        <div>
          {Array.from({ length: 6 }).map((_, index) => (
            <ShimmerLoader
              key={index}
              width="100%"
              height="20px"
              $marginBottom="10px"
            />
          ))}
        </div>
      </CardStackContent>

      <CardStackContent>
        <ShimmerLoader width="100%" height="50px" />
      </CardStackContent>
    </RFICardStack>

    <RFICardStack type="card-container-right">
      <RFICardStackRight type="card-stack-r-lbl">
        <ShimmerLoader width="140px" height="25px" $marginBottom="5px" />
      </RFICardStackRight>

      <RFICardStackRight type="card-stack-r-skeleton">
        <ToggleSwitchElement role="toggle-area">
          <ShimmerLoader width="80px" height="25px" />
        </ToggleSwitchElement>
        <div>
          <ShimmerLoader width="20px" height="25px" />
          <ShimmerLoader width="20px" height="25px" />
        </div>
        <div>
          <ShimmerLoader width="60px" height="25px" />
          <ShimmerLoader width="60px" height="25px" />
          <ShimmerLoader width="60px" height="25px" $marginBottom="10px" />
        </div>
      </RFICardStackRight>
    </RFICardStack>

    <CardStackContent type="card-stack-expander">
      <ShimmerLoader width="100%" height="40px" />
    </CardStackContent>

    <CardStackContent type="card-stack-expander">
      <ShimmerLoader width="100%" height="50px" />
    </CardStackContent>

    <CardStackContent type="card-stack-expander">
      <ShimmerLoader width="100%" height="40px" />
    </CardStackContent>
  </RFICard>
);

export default CivilRowSkeleton;
