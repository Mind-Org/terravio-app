import styled from "styled-components";
import { useMemo } from "react";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { useSLD } from "./useSLD";
import { feeder_cabling_status } from "../../styles/Statuses";
import { resolveCssVar } from "../../utils/helpers";
import SLDChartBox from "./SLDChartBox";

const spaceVAL = 20;

const options = {
  chartArea: {
    left: spaceVAL,
    top: spaceVAL,
    right: spaceVAL,
    bottom: 50,
  },
  vAxis: {
    textPosition: "none",
    gridlines: { color: "transparent" },
  },
  legend: { position: "none" },
};

const ChartContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  background-color: var(--color-grey-200);
  border-top: 2px inset rgba(0, 0, 0, 0.5);
  padding: 1rem;
`;

function SLDChartView() {
  const {
    sldData: feederCable,
    domainMap: feederDomainMap,
    isLoading,
  } = useSLD("feeder_cables");

  const getFeederDisplayValue = useMemo(
    () => createGetDisplayValue(feederDomainMap, isLoading),
    [feederDomainMap, isLoading]
  );

  // Build Chart Bar Graph Data
  const chartDataLength = useMemo(() => {
    if (!feederCable || feederCable.length === 0)
      return [["Status", "Total Length", { role: "style" }]];

    const lengthByStatus = {};
    const statusCount = {};

    feederCable.forEach((item) => {
      const statusKey = item.cabling_status ?? 0; // default to 0 if null
      statusCount[statusKey] = (statusCount[statusKey] || 0) + 1;
      const lengthNum = item.length ?? 0;

      lengthByStatus[statusKey] = (lengthByStatus[statusKey] || 0) + lengthNum;
    });

    // Build Google Charts data array
    const dataArray = [["Status", "Total Length", { role: "style" }]];

    let totalCount = Object.values(statusCount).reduce(
      (sum, count) => sum + count,
      0
    );

    Object.entries(lengthByStatus).forEach(([statusKey, totalLength]) => {
      const edgesCSSVar = feeder_cabling_status[statusKey];
      const edgesResolvedColor = resolveCssVar(edgesCSSVar);

      dataArray.push([
        getFeederDisplayValue("cabling_status", Number(statusKey)), // display label
        totalLength,
        edgesResolvedColor,
      ]);
    });

    // Total length across all statuses
    const segmentLength = Object.values(lengthByStatus).reduce(
      (sum, len) => sum + len,
      0
    );

    return { dataArray, totalCount, segmentLength };
  }, [feederCable, getFeederDisplayValue]);

  // Build Pie Chart Data
  const pieDataLength = useMemo(() => {
    if (!feederCable || feederCable.length === 0)
      return [["Status", "Total Length", { role: "style" }]];

    let totalCompleted = 0;
    let totalNotCompleted = 0;

    feederCable.forEach((item) => {
      const statusKey = item.cabling_status ?? 0;
      const lengthNum = item.length ?? 0;

      if (statusKey === 5) {
        totalCompleted += lengthNum;
      } else {
        totalNotCompleted += lengthNum;
      }
    });
    // Build Google Charts data array
    const dataArray = [["Status", "Total Length", { role: "style" }]];

    // Completed (keep original color from CSS var) then it will get the status
    const completedColor = resolveCssVar(feeder_cabling_status[5]);

    dataArray.push(["Completed", totalCompleted, completedColor]);

    // when not completed the color will be blue
    dataArray.push(["Not Completed", totalNotCompleted, "blue"]);

    const segmentLength = totalCompleted + totalNotCompleted;

    return { dataArray, segmentLength, totalCompleted, totalNotCompleted };
  }, [feederCable]);

  // data for bar chart
  const dataCabling = {
    chartData: chartDataLength,
    options,
    header: "Cabling Status by Length",
    leftCountLabel: "Total Segments",
    rightCountLabel: "Design Length",
  };

  // data for pie chart
  const dataCablingPie = {
    chartData: pieDataLength,
    options: {
      colors: [
        `${resolveCssVar("var(--color-green-700)")}`,
        `${resolveCssVar("var(--color-grey-500)")}`,
      ],
      legend: { position: "none" },
    },
    chartType: "PieChart",
    header: "Progress Chart",
    leftCountLabel: "Completed",
    rightCountLabel: "Outstanding",
  };

  return (
    <ChartContainer>
      <SLDChartBox {...dataCablingPie} />
      <SLDChartBox {...dataCabling} />
    </ChartContainer>
  );
}

export default SLDChartView;
