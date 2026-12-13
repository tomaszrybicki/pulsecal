import { useEffect, useState } from "react";
import { DEFAULT_MOVE_PULSE, DEFAULT_MOVE_THRESHOLD, DEFAULT_ZEN_SECONDS } from "../moves";
import { DEFAULT_SLOT_MIN, minutesLabel, type ProdHours } from "../prefs";
import { ANIM_MODES, type AnimMode } from "../motionPrefs";
import { ACHIEVEMENTS, CHEER_MODES, getCheerMode, getStats, reached, setCheerMode, type CheerMode } from "../cheers";
import { SheetFrame } from "./SheetFrame";
import { TimeField } from "./TimeField";
import { DEFAULT_DEADLINE_DAYS, deadlineColor, deadlineLabel } from "../deadline";

type Props = {
  moveThreshold: number;
  onMoveThreshold: (n: number) => void;
  /** Powyżej tylu przeniesień licznik w przeglądzie dnia pulsuje. */
  movePulse: number;
  onMovePulse: (n: number) => void;
  /** Podpowiedź „prosty krok” na pełnym ekranie + czas przed „Pomiń”. */
  zenGroom: boolean;
  onZenGroom: (on: boolean) => void;
  zenSeconds: number;
  onZenSeconds: (n: number) => void;
  /** Deadline: powyżej tylu dni plakietka jest niebieska. */
  deadlineDays: number;
  onDeadlineDays: (n: number) => void;
  hours: ProdHours;
  onHours: (h: ProdHours) => void;
  slotMin: number;
  onSlotMin: (n: number) => void;
  alwaysFull: boolean;
  onAlwaysFull: (on: boolean) => void;
  requireEstimate: boolean;
  onRequireEstimate: (on: boolean) => void;
  /** Tempo animacji (tylko na tym urządzeniu). */
  animMode: AnimMode;
  onAnimMode: (m: AnimMode) => void;
  /** Komputer: kliknięcie i tak zawsze otwiera pełną edycję. */
  isDesktop: boolean;
  onOpenSync: () => void;
  onClose: () => void;
};

const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const fromTime = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
};
const clampInt = (v: string, min: number, max: number, fallback: number) =>
  Math.min(max, Math.max(min, Math.round(Number(v) || fallback)));

/** Ustawienia aplikacji (odnośnik „ustawienia” na dole panelu bocznego). */
export function PrefsSheet(p: Props) {
  const [moveDraft, setMoveDraft] = useState(String(p.moveThreshold));
  const [pulseDraft, setPulseDraft] = useState(String(p.movePulse));
  const [zenDraft, setZenDraft] = useState(String(p.zenSeconds));
  const [slotDraft, setSlotDraft] = useState(String(p.slotMin));
  const [dlDraft, setDlDraft] = useState(String(p.deadlineDays));
  const dlDays = clampInt(dlDraft, 1, 60, DEFAULT_DEADLINE_DAYS);
  const [from, setFrom] = useState(toTime(p.hours.from));
  const [to, setTo] = useState(toTime(p.hours.to));
  const f = fromTime(from);
  const t = fromTime(to);
  const hoursOk = f !== null && t !== null && t > f;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") p.onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [p]);

  const commitHours = (nf: number | null = f, nt: number | null = t) => {
    if (nf !== null && nt !== null && nt > nf && (nf !== p.hours.from || nt !== p.hours.to)) p.onHours({ from: nf, to: nt });
  };

  return (
    <SheetFrame anchor={null} className="prefs-sheet" label="Ustawienia" onDismiss={p.onClose}>
      <h2>ustawienia</h2>

      <section className="prefs-group">
        <h3>godziny produktywności</h3>
        <div className="field-row">
          <div className="field">
            Od
            <TimeField
              label="Początek godzin produktywności"
              value={f ?? p.hours.from}
              onChange={(m) => {
                setFrom(toTime(m));
                commitHours(m, t);
              }}
            />
          </div>
          <div className="field">
            Do
            <TimeField
              label="Koniec godzin produktywności"
              value={t ?? p.hours.to}
              onChange={(m) => {
                setTo(toTime(m));
                commitHours(f, m);
              }}
            />
          </div>
        </div>
        {!hoursOk && <p className="hint warn-text">Koniec musi być później niż początek.</p>}
        <label className="field">
          Długość wpisu planowanego przyciskiem „P” (minuty)
          <input
            type="number"
            inputMode="numeric"
            min={5}
            max={240}
            step={5}
            value={slotDraft}
            onChange={(e) => setSlotDraft(e.target.value)}
            onBlur={() => {
              const v = clampInt(slotDraft, 5, 240, DEFAULT_SLOT_MIN);
              setSlotDraft(String(v));
              p.onSlotMin(v);
            }}
          />
        </label>
        <p className="hint">
          „P” na wpisie (po najechaniu myszą albo w pełnej edycji) wstawia go w najbliższe wolne miejsce tego dnia między{" "}
          {hoursOk ? `${minutesLabel(f)} a ${minutesLabel(t)}` : "tymi godzinami"}. Wpis z „P” przeniesiony na inny dzień
          (w widoku miesiąca albo „&gt;”) znowu dostaje najbliższą wolną godzinę. Wpis całodniowy dostaje tyle minut,
          ile wyżej; wpis z godziną zachowuje swoją długość.
        </p>
      </section>

      <section className="prefs-group">
        <h3>deadline</h3>
        <label className="field">
          Plakietka na wpisie jest niebieska, gdy do deadline'u zostało więcej niż (dni)
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={60}
            value={dlDraft}
            onChange={(e) => setDlDraft(e.target.value)}
            onBlur={() => {
              setDlDraft(String(dlDays));
              p.onDeadlineDays(dlDays);
            }}
          />
        </label>
        <div className="dl-scale" aria-hidden>
          {[dlDays + 3, dlDays + 1, dlDays, Math.round(dlDays * 0.66), Math.round(dlDays * 0.33), 1, 0, -1]
            .filter((n, i, a) => a.indexOf(n) === i)
            .map((n) => (
              <span key={n} className={`dl-badge${n < 0 ? " late" : ""}`} style={{ background: deadlineColor(n, dlDays) }}>
                {deadlineLabel(n)}
              </span>
            ))}
        </div>
        <p className="hint">
          Deadline ustawisz w pełnej edycji wpisu. Na wpisie w kalendarzu widać wtedy, ile dni jest od dnia wpisu do
          deadline'u (przeniesienie wpisu zmienia liczbę): powyżej {dlDays} {dlDays === 1 ? "dnia" : "dni"} niebiesko, im
          bliżej, tym bardziej czerwono, a gdy wpis wypada po deadlinie — z minusem.
        </p>
      </section>

      <section className="prefs-group">
        <h3>przenoszenie</h3>
        <label className="field">
          Co tyle przeniesień na inny dzień podpowiedz pierwszy krok
          <input
            type="number"
            inputMode="numeric"
            min={2}
            max={99}
            value={moveDraft}
            onChange={(e) => setMoveDraft(e.target.value)}
            onBlur={() => {
              const v = clampInt(moveDraft, 2, 99, DEFAULT_MOVE_THRESHOLD);
              setMoveDraft(String(v));
              p.onMoveThreshold(v);
            }}
          />
        </label>
        <p className="hint">
          Po {moveDraft || "N"} przeniesieniach otwiera się pełna edycja wpisu z kursorem w tytule; potem wpis można
          znowu przenieść {moveDraft || "N"} razy, zanim pojawi się ponownie. W oknie wpisu wyłączysz ją dla jednego wpisu
          („wyłącz podpowiedź” przy liczniku ↷).
        </p>
        <label className="field">
          Licznik przeniesień w przeglądzie dnia pulsuje, gdy wpis przeniesiono więcej niż (razy)
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={999}
            value={pulseDraft}
            onChange={(e) => setPulseDraft(e.target.value)}
            onBlur={() => {
              const v = clampInt(pulseDraft, 1, 999, DEFAULT_MOVE_PULSE);
              setPulseDraft(String(v));
              p.onMovePulse(v);
            }}
          />
        </label>
        <p className="hint">
          Np. <span className="dx-mv beat">↷{(Number(pulseDraft) || DEFAULT_MOVE_PULSE) + 1}</span> — wpis, który ciągle
          odkładasz, bije jak serce, żeby nie dało się go przeoczyć.
        </p>
        <label className="toggle">
          <input type="checkbox" checked={p.zenGroom} onChange={(e) => p.onZenGroom(e.target.checked)} />
          <span className="toggle-track" aria-hidden>
            <span className="toggle-knob" />
          </span>
          Podpowiedź „prosty krok” na pełnym ekranie (tryb skupienia)
        </label>
        <label className="field">
          Czas na przemyślenie, zanim da się pominąć (sekundy)
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={120}
            disabled={!p.zenGroom}
            value={zenDraft}
            onChange={(e) => setZenDraft(e.target.value)}
            onBlur={() => {
              const n = Number(zenDraft);
              const v = Number.isFinite(n) && zenDraft.trim() !== "" ? Math.min(120, Math.max(0, Math.round(n))) : DEFAULT_ZEN_SECONDS;
              setZenDraft(String(v));
              p.onZenSeconds(v);
            }}
          />
        </label>
        <p className="hint">
          Gdy wpis wraca N-ty raz, cały ekran zajmuje spokojne okno: nowa nazwa (pierwszy, mały krok), ile to zajmie
          i kolejne kroki do notatki. Przez {zenDraft || DEFAULT_ZEN_SECONDS} s nie da się go pominąć ani zamknąć — można
          tylko zapisać zmienioną nazwę albo kroki. 0 = „Pomiń” od razu.
        </p>
      </section>

      <section className="prefs-group">
        <h3>edycja</h3>
        <label className="toggle">
          <input
            type="checkbox"
            checked={p.isDesktop || p.alwaysFull}
            disabled={p.isDesktop}
            onChange={(e) => p.onAlwaysFull(e.target.checked)}
          />
          <span className="toggle-track" aria-hidden>
            <span className="toggle-knob" />
          </span>
          Zawsze pełna edycja po kliknięciu wpisu
        </label>
        <label className="toggle">
          <input type="checkbox" checked={p.requireEstimate} onChange={(e) => p.onRequireEstimate(e.target.checked)} />
          <span className="toggle-track" aria-hidden>
            <span className="toggle-knob" />
          </span>
          Wymagaj estymaty przy dodawaniu wpisu
        </label>
        <p className="hint">
          {p.isDesktop
            ? "Na komputerze kliknięcie zawsze otwiera pełną edycję. Ustawienie dotyczy telefonu."
            : "Bez szybkiej karty i „Więcej”. Ustawienie tylko na tym urządzeniu."}{" "}
          Z estymatą (5min / 30min / 1h / 2h+) nowego wpisu nie da się zapisać bez wybrania jednej z nich.
        </p>
      </section>

      <section className="prefs-group">
        <h3>animacje</h3>
        <div className="seg prefs-seg" role="radiogroup" aria-label="Animacje">
          {ANIM_MODES.map(([v, label]) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={p.animMode === v}
              className={p.animMode === v ? "on" : ""}
              onClick={() => p.onAnimMode(v)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="hint">
          {p.animMode === "full"
            ? "Sprężyste, z „odbiciem” — najładniejsze, ale okna pojawiają się wolniej."
            : p.animMode === "fast"
              ? "Te same sprężyste animacje, ale ok. 2,4× szybsze — okna i treść są od razu."
              : p.animMode === "min"
                ? "Jak „szybkie”, ale przegląd dnia („•••”, „+N więcej”) otwiera się i zamyka natychmiast."
                : "Bez animacji: wszystko pojawia się natychmiast (też najlżej dla baterii)."}{" "}
          Ustawienie tylko na tym urządzeniu.
        </p>
      </section>

      <Achievements />

      <div className="row-actions">
        <button type="button" className="ghost" onClick={p.onOpenSync}>
          Google Calendar…
        </button>
        <button type="button" className="primary" onClick={p.onClose}>
          Gotowe
        </button>
      </div>
    </SheetFrame>
  );
}

const shortDate = (ts: number) => new Date(ts).toLocaleDateString("pl-PL", { day: "numeric", month: "short" });

/** Zachęty (dymki po zamknięciu / usunięciu) i lista mini-osiągnięć, schowana pod przyciskiem. */
function Achievements() {
  const [mode, setMode] = useState<CheerMode>(getCheerMode);
  const [open, setOpen] = useState(false);
  const stats = getStats();
  const got = ACHIEVEMENTS.filter((a) => stats.unlocked[a.id]).length;
  return (
    <section className="prefs-group">
      <h3>zachęty</h3>
      <div className="seg prefs-seg" role="radiogroup" aria-label="Zachęty">
        {CHEER_MODES.map(([v, label]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={mode === v}
            className={mode === v ? "on" : ""}
            onClick={() => {
              setCheerMode(v);
              setMode(v);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="hint">
        {mode === "all"
          ? "Po zamknięciu zadania albo usunięciu wpisu u góry na chwilę wyskakuje „Świetna robota!”, a kilka pod rząd to „On fire!”."
          : mode === "awards"
            ? "Bez dymków po każdym zamknięciu — tylko nowe osiągnięcia."
            : "Nic nie wyskakuje; osiągnięcia dalej się liczą."}{" "}
        Tylko na tym urządzeniu.
      </p>
      <button type="button" className="ach-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden>🏆</span>
        osiągnięcia
        <span className="ach-count">
          {got} z {ACHIEVEMENTS.length}
        </span>
        <span className="dx-chev" aria-hidden>
          {open ? "▾" : "▸"}
        </span>
      </button>
      {open && (
        <ul className="ach-list">
          {ACHIEVEMENTS.map((a) => {
            const when = stats.unlocked[a.id];
            const hidden = a.secret && !when;
            const [n, need] = a.goal(stats);
            return (
              <li key={a.id} className={when ? "" : "locked"}>
                <span className="ach-icon" aria-hidden>
                  {hidden ? "❔" : a.icon}
                </span>
                <span className="ach-body">
                  <b>{hidden ? "???" : a.name}</b>
                  <span>{hidden ? "Ukryte — odkryjesz przy okazji." : a.desc}</span>
                  {!when && !hidden && need > 1 && (
                    <span className="ach-bar" title={`${Math.min(n, need)} z ${need}`}>
                      <i style={{ width: `${Math.min(100, (n / need) * 100)}%` }} />
                    </span>
                  )}
                </span>
                <span className="ach-when">{when ? shortDate(when) : !hidden && need > 1 && !reached(a, stats) ? `${Math.min(n, need)}/${need}` : ""}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
