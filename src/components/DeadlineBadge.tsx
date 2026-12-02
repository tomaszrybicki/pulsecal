import { useContext } from "react";
import { DeadlineContext, daysLeft, deadlineColor, deadlineLabel, deadlineTitle } from "../deadline";

/** Mała plakietka z liczbą dni do deadline'u wpisu (niebieska z zapasem, coraz bardziej czerwona przy terminie). */
export function DeadlineBadge({ at }: { at?: number }) {
  const { days, today } = useContext(DeadlineContext);
  if (!at) return null;
  const n = daysLeft(at, today);
  return (
    <span className={`dl-badge${n < 0 ? " late" : ""}`} style={{ background: deadlineColor(n, days) }} title={deadlineTitle(n)}>
      {deadlineLabel(n)}
    </span>
  );
}
