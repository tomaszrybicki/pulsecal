/**
 * Deadline wpisu (CalEvent.deadline = północ lokalna dnia deadline'u). Na wpisie w kalendarzu mała plakietka
 * z liczbą dni do deadline'u: powyżej progu (ustawienie, domyślnie 7 dni) niebieska, poniżej coraz bardziej
 * czerwona, po terminie ciemnoczerwona.
 */
import { createContext } from "react";
import { dayDiff, startOfDay } from "./time";

const KEY = "pulsecal:deadline-days";
export const DEFAULT_DEADLINE_DAYS = 7;

export function getDeadlineDays(): number {
  try {
    const v = Number(localStorage.getItem(KEY));
    return Number.isFinite(v) && v >= 1 ? Math.round(v) : DEFAULT_DEADLINE_DAYS;
  } catch {
    return DEFAULT_DEADLINE_DAYS;
  }
}

export function setDeadlineDays(n: number): void {
  try {
    localStorage.setItem(KEY, String(n));
  } catch {
    /* prywatne okno */
  }
}

/** Próg koloru i dzisiejszy dzień — przez kontekst, bo widoki kalendarza są memo (App podaje nową wartość). */
export const DeadlineContext = createContext<{ days: number; today: number }>({
  days: DEFAULT_DEADLINE_DAYS,
  today: startOfDay(new Date()).getTime(),
});

/** Ile dni do deadline'u (0 = dziś, ujemne = po terminie). */
export function daysLeft(deadline: number, today: number): number {
  return dayDiff(new Date(today), new Date(deadline));
}

/** Kolor plakietki: niebieski powyżej progu, poniżej od bursztynowego do czerwonego, po terminie ciemnoczerwony. */
export function deadlineColor(days: number, threshold: number): string {
  if (days > threshold) return "hsl(214 78% 54%)";
  if (days < 0) return "hsl(354 72% 38%)";
  const t = threshold > 0 ? Math.max(0, Math.min(1, days / threshold)) : 0;
  return `hsl(${Math.round(38 * t)} ${Math.round(84 - 6 * t)}% ${Math.round(48 + 4 * t)}%)`;
}

export function deadlineLabel(days: number): string {
  if (days === 0) return "dziś";
  return days < 0 ? `−${-days}d` : `${days}d`;
}

export function deadlineTitle(days: number): string {
  if (days === 0) return "Deadline: dziś";
  if (days === 1) return "Deadline: jutro";
  if (days < 0) return `Deadline minął ${-days === 1 ? "wczoraj" : `${-days} dni temu`}`;
  return `Do deadline'u: ${days} dni`;
}
