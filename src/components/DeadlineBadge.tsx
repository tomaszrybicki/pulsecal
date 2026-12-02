import { useContext } from "react";
import { DeadlineContext, daysLeft, deadlineColor, deadlineLabel, deadlineTitle } from "../deadline";

/**
 * Mała plakietka z liczbą dni od dnia wpisu do jego deadline'u (niebieska z zapasem, coraz bardziej czerwona
 * przy terminie, z minusem, gdy wpis jest zaplanowany po deadlinie). Przeniesienie wpisu zmienia liczbę.
 */
export function DeadlineBadge({ at, from }: { at?: number; from: number }) {
  const { days } = useContext(DeadlineContext);
  if (!at) return null;
  const n = daysLeft(at, from);
  return (
    <span className={`dl-badge${n < 0 ? " late" : ""}`} style={{ background: deadlineColor(n, days) }} title={deadlineTitle(n)}>
      {deadlineLabel(n)}
    </span>
  );
}
