import { Icon, StyledSummary, Title, Value } from "../styles/ReportStyles";

function DashboardCount({ title, value = 0, icon, color = "blue" }) {
  return (
    <StyledSummary>
      <Icon color={color}>{icon}</Icon>
      <Title>{title}</Title>
      <Value>{value}</Value>
    </StyledSummary>
  );
}

export default DashboardCount;
