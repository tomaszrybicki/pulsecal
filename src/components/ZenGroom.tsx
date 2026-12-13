/**
 * Tryb skupienia przy podpowiedzi „prosty krok” (wpis przeniesiony po raz N-ty): cały ekran, nic poza wpisem.
 * Duże pole na nową nazwę (pierwszy, mały krok), ile to zajmie, kolejne kroki do notatki.
 * Przez `seconds` sekund nie da się pominąć ani zamknąć (Esc, „Pomiń”) — można tylko zapisać zmianę;
 * potem „Pomiń” i „nie pytaj przy tym wpisie”.
 */
import { motion, useAnimate, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { animOff, tr } from "../motionPrefs";
import type { CalEvent } from "../types";
import { EstimatePicker } from "./EstimatePicker";

export type ZenResult = { title: string; notes: string; estimate?: number };

type Props = {
  event: CalEvent;
  /** Ile sekund trwa blokada „Pomiń”. */
  seconds: number;
  onSave: (r: ZenResult) => void;
  onSkip: () => void;
  onNudgeOff: () => void;
};

const R = 15;
const C = 2 * Math.PI * R;

export function ZenGroom({ event, seconds, onSave, onSkip, onNudgeOff }: Props) {
  const reduce = useReducedMotion();
  const still = Boolean(reduce) || animOff();
  const [title, setTitle] = useState(event.title);
  const [steps, setSteps] = useState("");
  const [estimate, setEstimate] = useState<number | undefined>(event.estimate);
  const [left, setLeft] = useState(seconds);
  // „nie teraz”: potrząśnięcie bez przebudowy pól (fokus i tekst zostają)
  const [scope, animate] = useAnimate();
  const input = useRef<HTMLInputElement>(null);

  // odliczanie blokady (ms → s)
  useEffect(() => {
    if (seconds <= 0) return;
    const start = Date.now();
    const t = window.setInterval(() => {
      const l = Math.max(0, seconds - (Date.now() - start) / 1000);
      setLeft(l);
      if (l <= 0) window.clearInterval(t);
    }, 100);
    return () => window.clearInterval(t);
  }, [seconds]);
  const locked = left > 0;

  useEffect(() => {
    input.current?.focus();
    input.current?.select();
  }, []);

  const changed = (title.trim() !== "" && title.trim() !== event.title) || steps.trim() !== "" || estimate !== event.estimate;
  const canSave = changed || !locked;
  const nope = () => {
    if (!still && scope.current) void animate(scope.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.38 });
  };

  const save = () => {
    if (!canSave) return nope();
    const lines = steps
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const notes = lines.length
      ? `${event.notes ? `${event.notes.trimEnd()}\n\n` : ""}Kolejne kroki:\n${lines.map((s) => `- ${s}`).join("\n")}`
      : event.notes;
    onSave({ title: title.trim() || event.title, notes, estimate });
  };
  const skip = () => (locked ? nope() : onSkip());

  // Esc: pominięcie dopiero po blokadzie; i tak nic nie przepuszczamy do okien pod spodem
  const keys = useRef({ save, skip });
  keys.current = { save, skip };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        keys.current.skip();
      } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        e.stopPropagation();
        keys.current.save();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  const frac = seconds > 0 ? left / seconds : 0;

  return (
    <motion.div
      className="zen"
      role="dialog"
      aria-modal="true"
      aria-label="Tryb skupienia: prosty krok"
      initial={still ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: still ? { duration: 0 } : { duration: 0.2 } }}
      transition={still ? { duration: 0 } : { duration: 0.35 }}
    >
      <div className="zen-blob" aria-hidden />
      <motion.div
        className="zen-inner"
        initial={still ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={tr({ type: "spring", stiffness: 260, damping: 26 })}
      >
        <div ref={scope} className="zen-shake">
        <span className="zen-kicker">↷ {event.moves}. przeniesienie · tryb skupienia</span>
        <h1 className="zen-q">Jaki jest pierwszy, mały krok?</h1>
        <p className="zen-why">
          Odkładasz ten wpis już {event.moves}. raz. Nazwij go tak, żeby dało się go zrobić od ręki — i zapisz, co dalej.
        </p>
        <p className="zen-was">
          było: <s>{event.title || "(bez tytułu)"}</s>
        </p>
        <input
          ref={input}
          className="zen-title"
          value={title}
          placeholder="np. Wynieść jeden karton"
          aria-label="Nowa nazwa wpisu"
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
          }}
        />
        <div className="zen-row">
          <span className="zen-label">ile to zajmie?</span>
          <EstimatePicker value={estimate} onChange={setEstimate} />
        </div>
        <textarea
          className="zen-steps"
          rows={3}
          value={steps}
          placeholder={"kolejne kroki — każdy w nowej linii (trafią do notatki)\nnp. posegregować rzeczy na półce\nzawieźć stare ubrania"}
          aria-label="Kolejne kroki"
          onChange={(e) => setSteps(e.target.value)}
        />
        <div className="zen-actions">
          <button type="button" className={`zen-save${canSave ? "" : " off"}`} onClick={save} title="Zapisz (Enter; w krokach Ctrl+Enter)">
            zapisz
          </button>
          <button
            type="button"
            className={`zen-skip${locked ? " locked" : ""}`}
            onClick={skip}
            aria-disabled={locked}
            title={locked ? "Najpierw chwila na przemyślenie" : "Pomiń bez zmian (Esc)"}
          >
            {locked && (
              <svg className="zen-ring" viewBox="0 0 36 36" aria-hidden>
                <circle cx="18" cy="18" r={R} className="track" />
                <circle cx="18" cy="18" r={R} className="left" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - frac) }} />
              </svg>
            )}
            {locked ? `pomiń za ${Math.ceil(left)} s` : "pomiń"}
          </button>
          {!locked && (
            <button type="button" className="zen-nudge-off" onClick={onNudgeOff} title="Licznik dalej liczy, ale ten ekran nie pojawi się już przy tym wpisie">
              nie pytaj przy tym wpisie
            </button>
          )}
        </div>
        <p className="zen-hint">
          {locked
            ? `Daj sobie ${Math.ceil(left)} s na przemyślenie — potem możesz pominąć.`
            : "Enter zapisuje · Esc pomija"}
        </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
