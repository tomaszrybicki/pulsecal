/**
 * Licznik przeniesień: ile razy wpis trafił na inny dzień (przeciągnięcie, „>”/„>>”, zmiana daty w edycji,
 * przeniesienie w Google). Zmiana godziny w tym samym dniu się nie liczy.
 * Co N przeniesień (ustawienie, domyślnie 10) proponujemy rozbicie wpisu na mniejsze kroki: N liczymy od
 * ostatniej podpowiedzi (`nudgedAt`), więc po niej wpis można znowu przenieść N razy. `nudgeOff` = nie pytaj.
 */
import type { CalEvent } from "./types";
import { sameDay } from "./time";

const THRESHOLD_KEY = "pulsecal:move-threshold";
export const DEFAULT_MOVE_THRESHOLD = 10;

export function getMoveThreshold(): number {
  const v = Number(localStorage.getItem(THRESHOLD_KEY));
  return Number.isFinite(v) && v >= 2 ? Math.round(v) : DEFAULT_MOVE_THRESHOLD;
}

export function setMoveThreshold(n: number): void {
  localStorage.setItem(THRESHOLD_KEY, String(n));
}

/** Powyżej tylu przeniesień licznik ↷N w przeglądzie dnia pulsuje jak serce (ustawienie). */
const PULSE_KEY = "pulsecal:move-pulse";
export const DEFAULT_MOVE_PULSE = 20;

export function getMovePulse(): number {
  try {
    const v = Number(localStorage.getItem(PULSE_KEY));
    return Number.isFinite(v) && v >= 1 ? Math.round(v) : DEFAULT_MOVE_PULSE;
  } catch {
    return DEFAULT_MOVE_PULSE;
  }
}

/**
 * Tryb skupienia przy podpowiedzi „prosty krok”: pełny ekran bez rozpraszaczy (ZenGroom.tsx) zamiast okna edycji.
 * Przez `zenSeconds` sekund nie da się pominąć (czas na nową nazwę i przemyślenie kolejnych kroków).
 */
const ZEN_KEY = "pulsecal:zen-groom";
const ZEN_SECONDS_KEY = "pulsecal:zen-seconds";
export const DEFAULT_ZEN_SECONDS = 5;

export function getZenGroom(): boolean {
  try {
    return localStorage.getItem(ZEN_KEY) !== "0";
  } catch {
    return true;
  }
}

export function setZenGroom(on: boolean): void {
  try {
    localStorage.setItem(ZEN_KEY, on ? "1" : "0");
  } catch {
    /* prywatne okno */
  }
}

export function getZenSeconds(): number {
  try {
    const raw = localStorage.getItem(ZEN_SECONDS_KEY);
    const v = Number(raw);
    return raw !== null && Number.isFinite(v) && v >= 0 ? Math.min(120, Math.round(v)) : DEFAULT_ZEN_SECONDS;
  } catch {
    return DEFAULT_ZEN_SECONDS;
  }
}

export function setZenSeconds(n: number): void {
  try {
    localStorage.setItem(ZEN_SECONDS_KEY, String(n));
  } catch {
    /* prywatne okno */
  }
}

export function setMovePulse(n: number): void {
  try {
    localStorage.setItem(PULSE_KEY, String(n));
  } catch {
    /* prywatne okno */
  }
}

/** Nowa wartość licznika po zmianie startu wpisu. */
export function countMove(prev: Pick<CalEvent, "start" | "moves">, nextStart: number): number {
  const n = prev.moves ?? 0;
  return sameDay(new Date(prev.start), new Date(nextStart)) ? n : n + 1;
}

type MoveState = Pick<CalEvent, "start" | "moves" | "nudgedAt" | "nudgeOff">;

/**
 * Przeniesienie wpisu: nowy licznik i czy pokazać podpowiedź. Podpowiedź wypada, gdy od ostatniej minęło
 * N przeniesień (wpisy sprzed `nudgedAt` liczą od ostatniej wielokrotności N, jak dawniej).
 */
export function moveStep(prev: MoveState, nextStart: number, threshold = getMoveThreshold()): { moves: number; nudge: boolean } {
  const before = prev.moves ?? 0;
  const moves = countMove(prev, nextStart);
  if (prev.nudgeOff || moves <= before) return { moves, nudge: false };
  const base = Math.min(prev.nudgedAt ?? Math.floor(before / threshold) * threshold, before);
  return { moves, nudge: moves - base >= threshold };
}

/** Pola licznika do zapisania razem z przeniesieniem (z podpowiedzią zapamiętujemy, przy którym była). */
export function moveFields(step: { moves: number; nudge: boolean }): Pick<CalEvent, "moves"> & { nudgedAt?: number } {
  return step.nudge ? { moves: step.moves, nudgedAt: step.moves } : { moves: step.moves };
}
