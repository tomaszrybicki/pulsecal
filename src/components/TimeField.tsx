/**
 * Pole godziny jak w Google Calendar: zawsze 24 h (bez AM/PM, niezależnie od języka przeglądarki),
 * kliknięcie otwiera listę co 15 minut, przewiniętą do wybranej godziny. Można też wpisać: „9”, „930”,
 * „9:30”, „9.30”, „21”. Pole końca (`from`) pokazuje listę od startu z długością w nawiasie: „10:30 (1 godz.)”.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Props = {
  /** Minuty od północy. */
  value: number;
  onChange: (minutes: number) => void;
  label: string;
  /** Pole końca tego samego dnia: lista od tej minuty, z długością. */
  from?: number;
  step?: number;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
export const hhmm = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

/** „9” → 540, „930” → 570, „9:30” / „9.30” / „9h30” → 570, „21” → 1260; null = nie godzina. */
export function parseTime(s: string): number | null {
  const t = s.trim().toLowerCase().replace(/\s+/g, "");
  let h: number;
  let m: number;
  const sep = /^(\d{1,2})(?:[:.,h](\d{1,2}))?$/.exec(t);
  const packed = /^(\d{3,4})$/.exec(t);
  if (sep) {
    h = Number(sep[1]);
    m = sep[2] ? Number(sep[2].length === 1 ? `${sep[2]}0` : sep[2]) : 0;
  } else if (packed) {
    const v = packed[1].padStart(4, "0");
    h = Number(v.slice(0, 2));
    m = Number(v.slice(2));
  } else {
    return null;
  }
  if (h > 23 || m > 59) return null;
  return h * 60 + m;
}

function durationLabel(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const r = min % 60;
  if (!r) return `${h} godz.`;
  if (r === 30) return `${h},5 godz.`;
  return `${h} godz. ${r} min`;
}

export function TimeField({ value, onChange, label, from, step = 15, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState<string | null>(null); // null = pole pokazuje zapisaną wartość
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  // wybór z listy / Enter / Esc zamykają pole same — wtedy utrata fokusu nie zapisuje jeszcze raz
  const skipBlur = useRef(false);

  const first = from !== undefined ? Math.floor(from / step) * step + step : 0;
  const options: number[] = [];
  for (let m = first; m < 24 * 60; m += step) options.push(m);
  // pozycja na liście: wybrana godzina albo najbliższa późniejsza
  const near = Math.max(0, options.findIndex((m) => m >= value));

  useLayoutEffect(() => {
    if (!open) return;
    const el = list.current?.children[active >= 0 ? active : near] as HTMLElement | undefined;
    const box = list.current;
    if (el && box) {
      const top = el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2;
      box.scrollTop = Math.max(0, top);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  useEffect(() => {
    if (!open) setActive(-1);
  }, [open]);

  const close = () => {
    setOpen(false);
    setText(null);
  };
  const commit = (raw: string | null) => {
    const m = raw === null ? null : parseTime(raw);
    if (m !== null && m !== value) onChange(m);
    close();
  };
  const leave = () => {
    skipBlur.current = true;
    input.current?.blur();
    skipBlur.current = false;
  };
  const pick = (m: number) => {
    if (m !== value) onChange(m);
    close();
    leave();
  };

  return (
    <div className={`time-field ${className}`}>
      <input
        ref={input}
        className="time-input"
        inputMode="numeric"
        autoComplete="off"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        value={text ?? hhmm(value)}
        onFocus={(e) => {
          setOpen(true);
          setText(hhmm(value));
          e.currentTarget.select();
        }}
        onClick={() => setOpen(true)}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onBlur={() => {
          if (!skipBlur.current) commit(text);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const cur = active >= 0 ? active : near - (e.key === "ArrowDown" ? 1 : 0);
            const next = Math.max(0, Math.min(options.length - 1, cur + (e.key === "ArrowDown" ? 1 : -1)));
            setActive(next);
            setText(hhmm(options[next]));
            setOpen(true);
          } else if (e.key === "Enter") {
            // Enter tylko tutaj — nie zapisuje / nie zamyka okna wpisu
            e.preventDefault();
            e.stopPropagation();
            commit(text);
            leave();
          } else if (e.key === "Escape") {
            e.stopPropagation();
            close();
            leave();
          }
        }}
      />
      {open && options.length > 0 && (
        <div className="time-pop" role="listbox" aria-label={label} ref={list} onMouseDown={(e) => e.preventDefault()}>
          {options.map((m, i) => (
            <button
              key={m}
              type="button"
              role="option"
              aria-selected={m === value}
              tabIndex={-1}
              className={`${m === value ? "on" : ""}${i === active ? " active" : ""}`}
              onClick={() => pick(m)}
            >
              {hhmm(m)}
              {from !== undefined && <span className="dur">({durationLabel(m - from)})</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
