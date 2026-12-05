/**
 * Szybkie przypisywanie w przeglądzie dnia: po kolei każdy wpis dnia bez epiku albo bez tagu (przełącznik),
 * z jednej strony epiki, z drugiej tagi — jedno kliknięcie zapisuje od razu. Gdy wpis ma już epik i tag,
 * od razu pokazuje się następny (przełącznik). Nazwa wpisu to zwykłe pole tekstowe (bez otwierania edycji).
 * Klawiatura: 1–9 epik, Shift+1–9 tag, Enter / → dalej, ← wstecz, Esc koniec.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { animOff, tr } from "../motionPrefs";
import { hasTag, normalizeTags, tagColor, tagKey } from "../tags";
import { formatClock, sameDay } from "../time";
import type { CalEvent } from "../types";
import type { EpicInfo } from "./EpicTag";

type Props = {
  /** Wpisy dnia, w kolejności listy. */
  events: CalEvent[];
  knownTags: string[];
  epics: ReadonlyMap<string, EpicInfo>;
  onPatch: (id: string, patch: Partial<CalEvent>) => void;
  /** Nowy epik o tej nazwie → jego ID. */
  onCreateEpic: (name: string) => string;
  onExit: () => void;
};

const AUTO_KEY = "pulsecal:assign-auto";
const MISSING_KEY = "pulsecal:assign-missing";
const RECENT_KEY = "pulsecal:assign-recent";
const EPICS_SHOWN = 12;
const TAGS_SHOWN = 16;

const readBool = (key: string, fallback: boolean) => {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v === "1";
  } catch {
    return fallback;
  }
};
const writeBool = (key: string, v: boolean) => {
  try {
    localStorage.setItem(key, v ? "1" : "0");
  } catch {
    /* prywatne okno */
  }
};

type Recent = { epics: string[]; tags: string[] };
function readRecent(): Recent {
  try {
    const r = JSON.parse(localStorage.getItem(RECENT_KEY) || "null") as Recent | null;
    return { epics: Array.isArray(r?.epics) ? r.epics : [], tags: Array.isArray(r?.tags) ? r.tags : [] };
  } catch {
    return { epics: [], tags: [] };
  }
}
function pushRecent(kind: "epics" | "tags", value: string) {
  const r = readRecent();
  const key = kind === "tags" ? tagKey(value) : value;
  r[kind] = [value, ...r[kind].filter((x) => (kind === "tags" ? tagKey(x) : x) !== key)].slice(0, 30);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(r));
  } catch {
    /* prywatne okno */
  }
}

const missing = (e: CalEvent) => !e.epicId || !(e.tags?.length);
const norm = (s: string) => s.trim().toLocaleLowerCase("pl");
const isField = (t: EventTarget | null) => t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");

export function QuickAssign({ events, knownTags, epics, onPatch, onCreateEpic, onExit }: Props) {
  const reduce = useReducedMotion();
  const still = Boolean(reduce) || animOff();
  const [autoNext, setAutoNext] = useState(() => readBool(AUTO_KEY, true));
  const [onlyMissing, setOnlyMissing] = useState(() => readBool(MISSING_KEY, true));

  // kolejka: stała na czas przeglądania (przypisanie nie wyrzuca wpisu spod ręki)
  const build = (only: boolean) => events.filter((e) => !only || missing(e)).map((e) => e.id);
  const [queue, setQueue] = useState<string[]>(() => build(onlyMissing));
  const [idx, setIdx] = useState(0);
  const byId = new Map(events.map((e) => [e.id, e]));
  const curId = queue[idx];
  const live = curId ? byId.get(curId) : undefined;

  // zmiany bieżącego wpisu widać od razu (baza dogania chwilę później)
  const [local, setLocal] = useState<{ id: string; epicId?: string | null; tags?: string[]; title?: string }>({ id: "" });
  const mine = local.id === curId ? local : { id: curId ?? "" };
  const epicId = mine.epicId !== undefined ? mine.epicId : (live?.epicId ?? null);
  const tags = mine.tags ?? live?.tags ?? [];
  const title = mine.title ?? live?.title ?? "";

  // wpis zniknął z dnia (przeniesiony, usunięty, ukryty filtrem) → następny
  useEffect(() => {
    if (curId && !live) setIdx((i) => i + 1);
  }, [curId, live]);

  const advanceTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
  }, []);

  const commitTitle = () => {
    if (!live || mine.title === undefined) return;
    const t = mine.title.trim();
    if (t && t !== live.title) onPatch(live.id, { title: t });
  };
  const go = (to: number) => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    commitTitle();
    setLocal({ id: "" });
    setIdx(Math.max(0, Math.min(queue.length, to)));
  };
  const maybeAdvance = (ep: string | null, tg: string[]) => {
    if (!autoNext || !ep || !tg.length) return;
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => go(idx + 1), still ? 0 : 170);
  };

  const pickEpic = (id: string) => {
    if (!live) return;
    const next = epicId === id ? null : id;
    setLocal({ ...mine, id: live.id, epicId: next });
    onPatch(live.id, { epicId: next ?? undefined });
    if (next) pushRecent("epics", next);
    maybeAdvance(next, tags);
  };
  const toggleTag = (tag: string) => {
    if (!live) return;
    const next = hasTag(tags, tag) ? tags.filter((t) => tagKey(t) !== tagKey(tag)) : normalizeTags([...tags, tag]);
    setLocal({ ...mine, id: live.id, tags: next });
    onPatch(live.id, { tags: next });
    if (next.length > tags.length) pushRecent("tags", tag);
    maybeAdvance(epicId, next);
  };

  // listy: ostatnio używane najpierw, potem epiki tego dnia, reszta (epiki po nazwie, tagi wg liczby wpisów)
  const recent = useMemo(readRecent, [idx]);
  const epicList = useMemo(() => {
    const today = new Set(events.map((e) => e.epicId).filter(Boolean) as string[]);
    const all = [...epics.entries()];
    const rank = (id: string) => {
      const r = recent.epics.indexOf(id);
      return r >= 0 ? r : today.has(id) ? 100 : 1000;
    };
    return all
      .map(([id, info]) => ({ id, label: info.ancestors.length ? info.path : info.title, color: info.color }))
      .sort((a, b) => rank(a.id) - rank(b.id) || a.label.localeCompare(b.label, "pl"));
  }, [epics, events, recent]);
  const tagList = useMemo(() => {
    const keys = new Set<string>();
    const out: string[] = [];
    for (const t of [...recent.tags, ...knownTags]) {
      if (keys.has(tagKey(t))) continue;
      keys.add(tagKey(t));
      out.push(t);
    }
    return out;
  }, [knownTags, recent]);

  const [epicQ, setEpicQ] = useState("");
  const [tagQ, setTagQ] = useState("");
  const shownEpics = epicQ
    ? epicList.filter((e) => norm(e.label).includes(norm(epicQ)))
    : epicList.slice(0, EPICS_SHOWN);
  const shownTags = tagQ ? tagList.filter((t) => norm(t).includes(norm(tagQ))) : tagList.slice(0, TAGS_SHOWN);
  // wybrany epik / tagi zawsze widoczne, nawet spoza pierwszych kilkunastu
  if (epicId && !shownEpics.some((e) => e.id === epicId)) {
    const sel = epicList.find((e) => e.id === epicId);
    if (sel) shownEpics.unshift(sel);
  }
  for (const t of tags) if (!shownTags.some((x) => tagKey(x) === tagKey(t))) shownTags.unshift(t);

  const submitEpic = () => {
    const q = epicQ.trim();
    if (!q) return;
    const exact = epicList.find((e) => norm(e.label) === norm(q)) ?? (shownEpics.length === 1 ? shownEpics[0] : undefined);
    const id = exact?.id ?? onCreateEpic(q);
    setEpicQ("");
    if (id && id !== epicId) pickEpic(id);
  };
  const submitTag = () => {
    const q = tagQ.trim();
    if (!q) return;
    const exact = tagList.find((t) => norm(t) === norm(q)) ?? (shownTags.length === 1 ? shownTags[0] : undefined);
    setTagQ("");
    const tag = exact ?? q;
    if (!hasTag(tags, tag)) toggleTag(tag);
  };

  // klawiatura (poza polami tekstowymi): 1–9 epik, Shift+1–9 tag, Enter/→ dalej, ← wstecz, Esc koniec
  const keys = useRef({ shownEpics, shownTags, pickEpic, toggleTag, go, idx, onExit });
  keys.current = { shownEpics, shownTags, pickEpic, toggleTag, go, idx, onExit };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = keys.current;
      if (e.key === "Escape") {
        // Esc kończy przypisywanie, nie zamyka przeglądu dnia (pole tekstowe: najpierw samo pole)
        e.stopPropagation();
        if (isField(e.target)) (e.target as HTMLElement).blur();
        else k.onExit();
        return;
      }
      if (isField(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
      const m = /^Digit([1-9])$/.exec(e.code);
      if (m) {
        e.preventDefault();
        const n = Number(m[1]) - 1;
        if (e.shiftKey) {
          const t = k.shownTags[n];
          if (t) k.toggleTag(t);
        } else {
          const ep = k.shownEpics[n];
          if (ep) k.pickEpic(ep.id);
        }
      } else if (e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        k.go(k.idx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        k.go(k.idx - 1);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  const restart = (only: boolean) => {
    setQueue(build(only));
    setIdx(0);
    setLocal({ id: "" });
  };

  const total = queue.length;
  const done = idx >= total;
  const when = (e: CalEvent) =>
    e.allDay ? "cały dzień" : `${formatClock(new Date(e.start))}–${formatClock(new Date(e.end))}${sameDay(new Date(e.start), new Date(e.end - 1)) ? "" : " (kilka dni)"}`;

  return (
    <div className="qa">
      <div className="qa-top">
        <b>przypisywanie</b>
        <span className="qa-count">{total ? `${Math.min(idx + 1, total)} / ${total}` : "0"}</span>
        <span className="qa-bar" aria-hidden>
          <i style={{ width: `${total ? (Math.min(idx, total) / total) * 100 : 100}%` }} />
        </span>
        <button type="button" className="qa-nav" disabled={idx === 0} onClick={() => go(idx - 1)} title="Poprzedni wpis (←)">
          ‹
        </button>
        <button type="button" className="qa-nav" disabled={done} onClick={() => go(idx + 1)} title="Następny wpis (Enter / →)">
          dalej ›
        </button>
        <button type="button" className="qa-end" onClick={onExit} title="Wróć do listy (Esc)">
          gotowe
        </button>
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        {done || !live ? (
          <motion.div
            key="done"
            className="qa-done"
            initial={still ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={tr({ type: "spring", stiffness: 420, damping: 30 })}
          >
            <span className="qa-done-mark">✓</span>
            <p>{total ? `Przejrzane: ${total} ${total === 1 ? "wpis" : total < 5 ? "wpisy" : "wpisów"}.` : onlyMissing ? "Wszystkie wpisy tego dnia mają epik i tag." : "Ten dzień jest pusty."}</p>
            <div className="qa-done-btns">
              <button type="button" className="qa-end" onClick={onExit}>
                wróć do listy
              </button>
              {total > 0 && (
                <button type="button" className="qa-nav" onClick={() => restart(onlyMissing)}>
                  jeszcze raz
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={live.id}
            className="qa-card"
            initial={still ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0, transition: tr({ type: "spring", stiffness: 620, damping: 36 }) }}
            exit={still ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -28, transition: tr({ duration: 0.12, ease: "easeIn" }) }}
          >
            <div className="qa-title-row">
              <span className="qa-when">{when(live)}</span>
              <input
                className="qa-title"
                value={title}
                aria-label="Nazwa wpisu"
                title="Kliknij, żeby zmienić nazwę (Enter zapisuje)"
                onChange={(e) => setLocal({ ...mine, id: live.id, title: e.target.value })}
                onBlur={commitTitle}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    e.currentTarget.blur();
                  }
                }}
              />
            </div>

            <div className="qa-cols">
              <section className="qa-col" aria-label="Epik">
                <header>
                  epik
                  {epicId && (
                    <button type="button" className="qa-clear" onClick={() => pickEpic(epicId)} title="Bez epiku">
                      × bez epiku
                    </button>
                  )}
                </header>
                <input
                  className="qa-find"
                  value={epicQ}
                  placeholder="szukaj albo nowy epik, Enter"
                  aria-label="Szukaj epiku albo wpisz nowy"
                  onChange={(e) => setEpicQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      submitEpic();
                    }
                  }}
                />
                <div className="qa-chips">
                  {shownEpics.map((ep, i) => (
                    <button
                      key={ep.id}
                      type="button"
                      className={`qa-chip${ep.id === epicId ? " on" : ""}`}
                      style={{ ["--c" as string]: ep.color }}
                      aria-pressed={ep.id === epicId}
                      onClick={() => pickEpic(ep.id)}
                    >
                      <span className="qa-dot" aria-hidden />
                      {ep.label}
                      {!epicQ && i < 9 && <kbd>{i + 1}</kbd>}
                    </button>
                  ))}
                  {!shownEpics.length && <span className="hint">{epicQ ? "Enter tworzy nowy epik" : "Brak epików"}</span>}
                </div>
              </section>

              <section className="qa-col" aria-label="Tagi">
                <header>
                  tagi
                  {tags.length > 0 && <span className="qa-sel">{tags.join(", ")}</span>}
                </header>
                <input
                  className="qa-find"
                  value={tagQ}
                  placeholder="szukaj albo nowy tag, Enter"
                  aria-label="Szukaj tagu albo wpisz nowy"
                  onChange={(e) => setTagQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      submitTag();
                    }
                  }}
                />
                <div className="qa-chips">
                  {shownTags.map((t, i) => {
                    const on = hasTag(tags, t);
                    return (
                      <button
                        key={tagKey(t)}
                        type="button"
                        className={`qa-chip${on ? " on" : ""}`}
                        style={{ ["--c" as string]: tagColor(t) }}
                        aria-pressed={on}
                        onClick={() => toggleTag(t)}
                      >
                        <span className="qa-dot" aria-hidden />
                        {t}
                        {!tagQ && i < 9 && <kbd>⇧{i + 1}</kbd>}
                      </button>
                    );
                  })}
                  {!shownTags.length && <span className="hint">{tagQ ? "Enter dodaje nowy tag" : "Brak tagów"}</span>}
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="qa-opts">
        <label>
          <input
            type="checkbox"
            checked={autoNext}
            onChange={(e) => {
              setAutoNext(e.target.checked);
              writeBool(AUTO_KEY, e.target.checked);
            }}
          />
          od razu następny, gdy wpis ma epik i tag
        </label>
        <label>
          <input
            type="checkbox"
            checked={onlyMissing}
            onChange={(e) => {
              setOnlyMissing(e.target.checked);
              writeBool(MISSING_KEY, e.target.checked);
              restart(e.target.checked);
            }}
          />
          tylko wpisy bez tagu lub bez epiku
        </label>
        <span className="qa-keys hint">1–9 epik · ⇧1–9 tag · Enter dalej · ← wstecz · Esc koniec</span>
      </div>
    </div>
  );
}
