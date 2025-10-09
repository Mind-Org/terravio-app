import React from "react";
import { Chart } from "react-google-charts";
import styled, { css } from "styled-components";
import { Col } from "../../ui/Table";
import DashboardBox from "../dashboard/DashboardBox";
import Heading from "../../ui/Heading";

export const dataX = [
  ["Element", "Density", { role: "style" }],
  ["Copper", 8.94, "#b87333"],
  ["Silver", 10.49, "silver"],
  ["Gold", 19.3, "gold"],
  ["Platinum", 21.45, "color: #e5e4e2"],
];

// export const options = {
//   hAxis: {
//     gridlines: { color: "transparent" }, // removes vertical gridlines
//   },
//   vAxis: {
//     gridlines: { color: "transparent" }, // removes horizontal gridlines
//   },
// };
const spaceVAL = 20;

const options = {
  chartArea: {
    left: spaceVAL,
    top: spaceVAL,
    right: spaceVAL,
    bottom: spaceVAL,
  },
  vAxis: {
    textPosition: "none",
    gridlines: { color: "transparent" },
  },
  legend: { position: "none" },
};

console.log("data", Object.keys(dataX).length);

const ChartContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  background-color: var(--color-grey-300);
  border-top: 2px inset rgba(0, 0, 0, 0.5);
  padding: 1rem;
`;

function SLDChartView({ data }) {
  console.log("data", data);
  return (
    <ChartContainer>
      <DashboardBox type="sld-dashboard-box">
        <Heading as="h4">Cabling Status</Heading>
        <Chart
          chartType="ColumnChart"
          width="100%"
          height="100%"
          data={dataX}
          options={options}
        />
      </DashboardBox>

      <DashboardBox type="sld-dashboard-box">
        <Chart
          chartType="ColumnChart"
          width="100%"
          height="100%"
          data={dataX}
          options={options}
        />
      </DashboardBox>
      <DashboardBox type="sld-dashboard-box">
        <Chart
          chartType="ColumnChart"
          width="100%"
          height="100%"
          data={dataX}
          options={options}
        />
      </DashboardBox>
      <DashboardBox type="sld-dashboard-box">
        <Chart
          chartType="ColumnChart"
          width="100%"
          height="100%"
          data={dataX}
          options={options}
        />
      </DashboardBox>

      <Col type="sld-label-box">
        <DashboardBox />
        <DashboardBox />
      </Col>
      <Col type="sld-label-box">
        <DashboardBox />
        <DashboardBox />
      </Col>
      <Col type="sld-label-box">
        <DashboardBox />
        <DashboardBox />
      </Col>
      <Col type="sld-label-box">
        <DashboardBox />
        <DashboardBox />
      </Col>
    </ChartContainer>
  );
}

export default SLDChartView;
