import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export function useMoveBack() {
  const navigate = useNavigate();
  const { job_pack_id } = useParams();

  const isNewTab = window.history.length <= 2;

  const moveBack = useCallback(() => {
    if (isNewTab) {
      navigate(`/civils${job_pack_id ? `?job_pack_id=${job_pack_id}` : ""}`);
      return { new_tab: true };
    } else {
      navigate(-1);
      return { new_tab: false };
    }
  }, [isNewTab, job_pack_id, navigate]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Backspace") {
        moveBack();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [moveBack]);

  return { moveBack, isNewTab };
}
