/**
 * „Proca” na przycisku „>>” w przeglądzie dnia: przytrzymaj (albo od razu pociągnij) i ciągnij kursor jak gumę —
 * na półokręgu wyskakują przeniesienia o 2, 3, 4, 5, 6, 7 dni i 2 tygodnie, nad każdym dzień tygodnia.
 * Kierunek pociągnięcia wybiera opcję, puszczenie „wystrzeliwuje” wpis. Puszczenie blisko przycisku albo Esc = nic.
 * Zwykłe kliknięcie „>>” dalej przenosi o tydzień.
 *
 * Jeden kontroler na cały przegląd dnia (`useSlingshot`), bo wiersz z przeniesionym wpisem znika od razu,
 * a animacja wystrzału ma się dokończyć. Nakładka idzie przez portal do <body> (okno dnia ma transform).
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent as RMouseEvent, type PointerEvent as RPointerEvent } from "react";
import { createPortal } from "react-dom";
import { animOff, tr } from "../motionPrefs";
import { addDays } from "../time";

export type SlingOption = { days: number; label: string; weekday: string; date: string };

const DAYS = [2, 3, 4, 5, 6, 7, 14];
/** Przytrzymanie (ms), po którym proca się napina bez ruszania kursorem. */
const HOLD_MS = 260;
/** Promień półokręgu i najmniejsze naciągnięcie, przy którym coś jest wybrane. */
const R = 116;
const DEAD = 34;

/** Opcje dla wpisu zaczynającego się `from` (dzień tygodnia i data po przeniesieniu). */
export function slingOptions(from: number): SlingOption[] {
  return DAYS.map((n) => {
    const d = addDays(new Date(from), n);
    return {
      days: n,
      label: n === 14 ? "2 tyg." : `+${n}`,
      weekday: d.toLocaleDateString("pl-PL", { weekday: "long" }),
      date: d.toLocaleDateString("pl-PL", { day: "numeric", month: "short" }),
    };
  });
}

type Pt = { x: number; y: number };
type Aim = {
  id: number;
  /** Środek przycisku (zaczep gumy). */
  anchor: Pt;
  /** Środek półokręgu (przesunięty, gdy przycisk jest przy brzegu ekranu). */
  center: Pt;
  /** Półokrąg pod przyciskiem, gdy nad nim brakuje miejsca. */
  down: boolean;
  pointer: Pt;
  sel: number | null;
  options: SlingOption[];
  color: string;
  /** Po puszczeniu: indeks wystrzelonej opcji (animacja, potem nakładka znika). */
  fired: number | null;
};

const angleOf = (i: number, n: number) => Math.PI - (i * Math.PI) / (n - 1);

function place(a: Aim, i: number): Pt {
  const t = angleOf(i, a.options.length);
  return { x: a.center.x + R * Math.cos(t), y: a.center.y + (a.down ? 1 : -1) * R * Math.sin(t) };
}

/** Opcja w kierunku kursora (od środka półokręgu); za blisko albo w złą stronę → brak. */
function pick(center: Pt, down: boolean, p: Pt, n: number): number | null {
  const vx = p.x - center.x;
  const vy = (p.y - center.y) * (down ? 1 : -1);
  if (Math.hypot(vx, vy) < DEAD) return null;
  let a = Math.atan2(vy, vx);
  if (a < -Math.PI / 6 && a > (-5 * Math.PI) / 6) return null; // ciągnie w przeciwną stronę
  if (a < 0) a = a < -Math.PI / 2 ? Math.PI : 0;
  const step = Math.PI / (n - 1);
  return Math.max(0, Math.min(n - 1, Math.round((Math.PI - a) / step)));
}

type BindArgs = {
  /** Początek wpisu (do dni tygodnia). */
  from: number;
  color: string;
  /** Zwykłe kliknięcie. */
  onTap: () => void;
  /** Wybrana opcja (dni). */
  onPick: (days: number) => void;
};

export function useSlingshot() {
  const [aim, setAimState] = useState<Aim | null>(null);
  // aktualny stan od razu (zdarzenia wskaźnika potrafią przyjść szybciej niż render)
  const live = useRef<Aim | null>(null);
  const setAim = (a: Aim | null) => {
    live.current = a;
    setAimState(a);
  };
  const g = useRef<{ start: Pt; timer: number; armed: boolean; args: BindArgs; anchor: Pt } | null>(null);
  const swallowClick = useRef(false);
  const seq = useRef(0);

  const clear = () => {
    if (g.current) window.clearTimeout(g.current.timer);
    g.current = null;
  };

  const arm = (p: Pt) => {
    const cur = g.current;
    if (!cur || cur.armed) return;
    cur.armed = true;
    const vw = window.innerWidth;
    const down = cur.anchor.y - R - 56 < 8 && cur.anchor.y + R + 56 < window.innerHeight;
    const center = { x: Math.max(R + 36, Math.min(vw - R - 36, cur.anchor.x)), y: cur.anchor.y };
    const options = slingOptions(cur.args.from);
    seq.current += 1;
    setAim({
      id: seq.current,
      anchor: cur.anchor,
      center,
      down,
      pointer: p,
      sel: pick(center, down, p, options.length),
      options,
      color: cur.args.color,
      fired: null,
    });
  };

  // Esc w trakcie naciągania: odpuść (i nie zamykaj przeglądu dnia)
  useEffect(() => {
    if (!aim || aim.fired !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      e.preventDefault();
      clear();
      swallowClick.current = true;
      setAim(null);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [aim]);

  // po wystrzale: chwila na animację, potem nakładka znika
  useEffect(() => {
    if (!aim || aim.fired === null) return;
    const t = window.setTimeout(() => {
      if (live.current?.id === aim.id) setAim(null);
    }, animOff() ? 0 : 320);
    return () => window.clearTimeout(t);
  }, [aim]);

  const bind = (args: BindArgs) => ({
    onPointerDown: (e: RPointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0) return;
      clear();
      swallowClick.current = false;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.setPointerCapture(e.pointerId);
      const start = { x: e.clientX, y: e.clientY };
      g.current = {
        start,
        armed: false,
        args,
        anchor: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
        timer: window.setTimeout(() => arm(start), HOLD_MS),
      };
    },
    onPointerMove: (e: RPointerEvent<HTMLButtonElement>) => {
      const cur = g.current;
      if (!cur) return;
      const p = { x: e.clientX, y: e.clientY };
      if (!cur.armed) {
        if (Math.hypot(p.x - cur.start.x, p.y - cur.start.y) > 8) arm(p);
        return;
      }
      const a = live.current;
      if (a && a.fired === null) setAim({ ...a, pointer: p, sel: pick(a.center, a.down, p, a.options.length) });
    },
    onPointerUp: () => {
      const cur = g.current;
      clear();
      if (!cur?.armed) return; // zwykłe kliknięcie → onClick
      swallowClick.current = true;
      const a = live.current;
      if (a && a.sel !== null) {
        cur.args.onPick(a.options[a.sel].days);
        setAim({ ...a, fired: a.sel });
      } else {
        setAim(null);
      }
    },
    onPointerCancel: () => {
      clear();
      setAim(null);
    },
    onClick: () => {
      if (swallowClick.current) {
        swallowClick.current = false;
        return;
      }
      args.onTap();
    },
    // długie przytrzymanie palcem nie otwiera menu przeglądarki
    onContextMenu: (e: RMouseEvent) => e.preventDefault(),
  });

  const overlay = createPortal(<AnimatePresence>{aim && <SlingOverlay key={aim.id} aim={aim} />}</AnimatePresence>, document.body);
  return { bind, overlay, active: aim !== null };
}

function SlingOverlay({ aim }: { aim: Aim }) {
  const reduce = useReducedMotion();
  const still = reduce || animOff();
  // opcje wyskakują po kolei tylko przy otwarciu; potem (wybór, wystrzał) bez opóźnień
  const [settled, setSettled] = useState(still);
  useEffect(() => {
    if (still) return;
    const t = window.setTimeout(() => setSettled(true), 420);
    return () => window.clearTimeout(t);
  }, [still]);
  const spring = still ? { duration: 0 } : tr({ type: "spring" as const, stiffness: 520, damping: 26 });
  const { anchor, pointer, sel, fired } = aim;
  // guma: dwa ramiona procy (po bokach przycisku) do „kieszeni” pod kursorem; im mocniej naciągnięta, tym cieńsza
  const pouch = fired !== null ? anchor : pointer;
  const stretch = Math.hypot(pouch.x - anchor.x, pouch.y - anchor.y);
  const width = Math.max(1.3, 4 - stretch / 55);
  const prong = 11;
  const chosen = sel !== null ? aim.options[sel] : null;

  return (
    <motion.div
      className={`sling${aim.down ? " down" : ""}`}
      aria-hidden
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: still ? 0 : 0.18 } }}
    >
      <motion.div
        className="sling-halo"
        style={{ left: aim.center.x, top: aim.center.y }}
        initial={still ? false : { scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: fired !== null ? 0 : 1 }}
        transition={still ? { duration: 0 } : { duration: 0.22 }}
      />
      <svg className="sling-rope" width="100%" height="100%">
        <motion.path
          initial={false}
          animate={{ d: `M${anchor.x - prong} ${anchor.y} L${pouch.x} ${pouch.y} L${anchor.x + prong} ${anchor.y}` }}
          transition={fired !== null && !still ? { type: "spring", stiffness: 900, damping: 18 } : { duration: 0 }}
          style={{ strokeWidth: width }}
        />
        <motion.circle
          className="sling-pouch"
          r={7}
          initial={false}
          animate={{ cx: pouch.x, cy: pouch.y }}
          transition={fired !== null && !still ? { type: "spring", stiffness: 900, damping: 18 } : { duration: 0 }}
          style={{ fill: aim.color }}
        />
        <circle className="sling-knot" cx={anchor.x - prong} cy={anchor.y} r={2.6} />
        <circle className="sling-knot" cx={anchor.x + prong} cy={anchor.y} r={2.6} />
      </svg>

      {aim.options.map((o, i) => {
        const p = place(aim, i);
        const on = sel === i;
        const shot = fired === i;
        const gone = fired !== null && !shot;
        return (
          <motion.div
            key={o.days}
            className={`sling-opt${on ? " on" : ""}${shot ? " shot" : ""}`}
            style={{ left: p.x, top: p.y }}
            initial={still ? false : { x: anchor.x - p.x, y: anchor.y - p.y, scale: 0.3, opacity: 0 }}
            animate={
              shot
                ? { x: 0, y: 0, scale: 1.45, opacity: 0 }
                : gone
                  ? { x: (anchor.x - p.x) * 0.6, y: (anchor.y - p.y) * 0.6, scale: 0.4, opacity: 0 }
                  : { x: 0, y: 0, scale: on ? 1.2 : 1, opacity: 1 }
            }
            transition={
              still
                ? { duration: 0 }
                : shot
                  ? { duration: 0.3, ease: "easeOut" }
                  : { ...spring, delay: settled ? 0 : i * 0.035 }
            }
          >
            <span className="sling-day">{o.weekday}</span>
            <span className="sling-bubble">{o.label}</span>
          </motion.div>
        );
      })}

      <motion.div
        className="sling-caption"
        style={{ left: aim.center.x, top: aim.down ? aim.center.y - 34 : aim.center.y + 26 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: fired !== null ? 0 : 1 }}
        transition={{ duration: still ? 0 : 0.15 }}
      >
        {chosen ? `${chosen.label === "2 tyg." ? "za 2 tygodnie" : `za ${chosen.days} dni`} → ${chosen.weekday}, ${chosen.date}` : "pociągnij w stronę dnia i puść"}
      </motion.div>
    </motion.div>
  );
}
