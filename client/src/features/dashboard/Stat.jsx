import { useNavigate } from "react-router-dom";
import { Icon, StyledSummary, Title, Value } from "../../styles/ReportStyles";

function Stat({ icon, title, value, color, code }) {
  const navigate = useNavigate(); // React Router navigation
  const isClickable = value > 0; // Only clickable if value > 0

  const handleClick = () => {
    if (isClickable) {
      navigate(`/civils?civils_status=${code}`);
    }
  };
  return (
    <StyledSummary>
      <Icon color={color}>{icon}</Icon>
      <Title>{title}</Title>
      <Value $clickable={isClickable} onClick={handleClick}>
        {value}
      </Value>
    </StyledSummary>
  );
}

export default Stat;
