import Chart from "react-google-charts";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import DashboardBox from "../dashboard/DashboardBox";
import { Col } from "../../ui/Table";
import { Value } from "../../styles/ReportStyles";
import { EmptyData } from "./SLDStyle";

function SLDChartBox({
  header,
  chartData,
  options,
  chartType = "ColumnChart",
  leftCountLabel,
  rightCountLabel,
}) {
  const hasData = chartData?.dataArray && chartData.dataArray.length > 1;

  return (
    <>
      <Row type="sld-dashboard-vertical">
        <DashboardBox type="sld-dashboard-box">
          <Heading as="h4">{header}</Heading>
          {hasData ? (
            <Chart
              chartType={chartType}
              width="100%"
              height="100%"
              data={chartData.dataArray}
              options={options}
            />
          ) : (
            <EmptyData>No data available</EmptyData>
          )}
        </DashboardBox>
        <Col type="sld-label-box">
          <DashboardBox type="sld-dashboard-counter">
            <Value type="sld-counter">
              {chartType === "PieChart"
                ? chartData.totalCompleted?.toLocaleString("en") || 0
                : chartData.totalCount?.toLocaleString("en") || 0}
            </Value>
            <label>{leftCountLabel}</label>
          </DashboardBox>
          <DashboardBox type="sld-dashboard-counter">
            <Value type="sld-counter">
              {chartType === "PieChart"
                ? chartData.totalNotCompleted?.toLocaleString("en") || 0
                : chartData.segmentLength?.toLocaleString("en") || 0}
            </Value>
            <label>{rightCountLabel}</label>
          </DashboardBox>
        </Col>
      </Row>
    </>
  );
}

export default SLDChartBox;
