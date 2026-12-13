# HANDOFF: Pulsecal work status (2026-11-17)

## TODO (owner's list)
- [ ] **Conflict handling between Google Calendar and the local DB.** Today it is last-writer-wins
  (`applyRemote` in `sync/google.ts`: local `updatedAt` vs Google `updated`), so a simultaneous edit on
  both sides silently loses one version. Build a real system:
  1. Detect: local entry is `pending` AND Google's etag differs from the last synced `googleEtag`
     (both sides changed since the last sync) → conflict, instead of picking the newer one.
  2. Merge what can be merged field by field (title / time / notes / tags / colour) when only different
     fields changed; that needs the last synced snapshot (store it, e.g. `syncBase` on the event).
  3. Real conflicts: keep both versions (e.g. `conflict` field with the remote copy), mark the entry in
     the UI, let the owner pick „moja / z Google / połącz”; don't push until resolved.
  4. Edge cases: deleted on one side + edited on the other; recurring instances; the same event edited on
     two devices (both push to Google).
  5. A small log of resolved conflicts (for trust/debugging).
- [x] **Month view: day popup + "triage" of a day's events** (don't open the map for "+N więcej").
  1. "+N więcej" opens a popup with **all** events of that day (instead of switching to the map/week).
  2. Every day that has any event gets a small button at the bottom of its cell that opens an
     **analysis/triage mode** for that day: a list of the day's events, each with
     `>` = move to the next day and `>>` = move by 7 days (keep the time of day; all-day stays all-day).
  3. A general button **„> wszystkie niepilne”** that moves to the next day every event of that day that
     has neither the tag `pilne` nor `ważne`.
  Notes: moves go through `saveLocal` (pending → sync) like drag & drop; an undo toast would be welcome;
  this is also a natural ADHD feature (low-friction rescheduling).
- [x] **Default tag „ważne”**: added automatically to every event whose title starts with `!`
  (e.g. „!zapłacić czynsz”). Decide: strip the `!` from the title or keep it; apply on save in the app
  (QuickCard / EventSheet / quick add) and also to events pulled from Google; don't remove the tag again
  if the user deletes it manually later (only add on create / when the `!` is newly added).
- [x] **Month view: alphabetical order of events within a day** (by title, Polish collation:
  `localeCompare(…, "pl")`).
- [x] **Month view: timed events (not all-day) shown first**, all-day after them.
  Today `layoutWeek()` in `MonthView.tsx` does the opposite: bars (all-day / multi-day) first, then timed
  by start time. Notes for both items:
  - decide the order *inside* the timed group: alphabetical (item 3) or by time — ask the owner;
  - multi-day bars span several days and must keep one lane across the week, so a per-day sort can't
    fully apply to them; simplest: timed single-day first (sorted), then all-day/multi-day bars below
    (sorted alphabetically), lanes assigned in that order.
- [x] **Right-click context menu on an event** (desktop): small popup at the cursor (reuse
  `useAnchoredPlacement`) with **Usuń**, the **colour** swatches and **tags** (toggle existing tags, add a new
  one). Changes save immediately via `saveLocal` + `requestSync`. Esc / click outside closes. On touch the
  long-press is already drag, so a phone equivalent needs a separate decision (e.g. the quick card).
- [x] **Tag dots on every event**: each tag shown as a small dot in the tag's colour (`tagColor`) on the
  event in all views (map blobs, month chips, all-day bars) — replaces the text line `.blob-tags` in the map.
- [x] **Hover delete button on every event** (desktop, `@media (hover: hover)`): a small × that deletes
  immediately, **no confirmation** (owner's wish: less menu diving). Must not start a drag or open the editor
  (stopPropagation on pointerdown/click). Strongly suggested: an „Cofnij” (undo) toast instead of a
  confirmation, since `removeLocal` of a Google-synced event becomes a DELETE in Google on the next sync —
  undo must restore the record before that sync runs (or re-create it).
- [x] **„miesiąc” button must always be visible.** Cause: with a week range picked in the mini calendar,
  App renders the grid chip as `gridLabel` = „2 tyg.” instead of „miesiąc” (topbar on desktop, drawer on
  phone), so the month option seems to disappear. Fix idea: always show „mapa” + „miesiąc”; clicking
  „miesiąc” clears `weekSel` and shows the month of `focus`; show the active range as its own extra chip
  („2 tyg. ×”) next to them.
- [x] **Colour sync Google → Pulsecal must be faithful** (red in GCal → red/similar in Pulsecal).
  Current state (`remoteColor()` in `sync/google.ts`, `GOOGLE_COLOR_MAP` in `colors.ts`): an event's
  `colorId` (1–11) maps to the nearest of our 6 palette colours; our own `pulseColor` wins only if `colorId`
  still matches it. Gaps to fix/check:
  - events **without `colorId`** use the *calendar's* colour in Google, but we show the default „sky” blue →
    read the calendar's `backgroundColor` (calendarList, already fetched in `listCalendars()`) and use the
    nearest palette colour as the default;
  - colours with no close match (Graphite „8” → `#c4b5a5` is not in the palette, so `colorInk` falls back;
    Grape vs Lavender, Basil vs Sage collapse) → either extend the palette with Google's 11 colours or pick
    nearest by real colour distance;
  - check with a real Google account: change the colour in GCal → after a sync the event changes colour in
    Pulsecal (the etag changes, so `applyRemote` re-applies it), and back.
  - **Owner's observation (most important):** events that have a GCal *colour label* (Google lets you name
    the event colours, e.g. „Praca” = Tomato) get the wrong colour in Pulsecal. In the API a label is still
    just the event's `colorId` (the names live in the user's settings), so the mismatch is in our mapping:
    fetch the real hex values from `GET /colors` (`event` palette) once, map by actual colour distance (or
    keep the exact hex), and log `colorId` → our colour for a few mis-coloured events to confirm. Check also
    that such events aren't keeping a stale `pulseColor` from an earlier push (it wins when `colorId` matches).
- [x] **Dark mode toggle**: a switch (auto / jasny / ciemny, default auto = `prefers-color-scheme`), stored
  in localStorage, applied as `data-theme` on `<html>`. Needs: dark values for the `:root` variables
  (`--paper`, `--ink`, `--glass`…), replacing hard-coded light colours (`#fffaf2`, `#efe8dc` in `.sheet`,
  `.field`, `.tag-box`, `.search-box`, `.mini-chip`, toasts…), event colours readable on dark (blob
  background mix with black instead of white), the PWA `theme-color` meta. Place: settings sheet or sidebar.
- [x] **Date picker: Monday as the first day of the week.** The editor uses native `<input type="date">` /
  `datetime-local`; their popup calendar follows the browser/OS locale, not the page (Chrome on an English
  Windows starts on Sunday; `lang="pl"` on `<html>` doesn't change it reliably). The mini calendar and the
  month view already start on Monday. Options: a small custom picker built from `MiniCalendar` (consistent
  look, Monday first, works with our blob style) for date + a time field/chips for the time; keep native
  inputs on iOS where the wheel picker is good and has no week grid.
- [ ] **P2 – Undo button for the last action**: a persistent „Cofnij” (e.g. in the topbar or the dock, plus
  Ctrl/Cmd+Z) that undoes the most recent change — move, resize, delete, edit, tag/colour change, day triage —
  not only while the toast is visible. Today undo exists only in the toast after delete and day-panel moves
  (`deleteEvent`, `shiftEvents` in App). Idea: a small undo stack of `{ label, before: CalEvent[] }`
  snapshots taken before every `saveLocal`/`removeLocal` from the UI; undo = put the snapshots back
  (re-create with a new id if a deletion already reached Google, as `deleteEvent` does).
- [ ] **P2 – Silent reconnect after the 1 h token expiry** (no backend): when the token has expired, the
  user's next click anywhere calls `connectGoogle()` (prompt "") inside that gesture — usually just a short
  popup flash. The full fix (log in once) needs a small backend with refresh tokens — ask the owner first.
- [x] **P2 – Tag rules**: rules like „title (or notes) contains word X → add tag Y” (e.g. „dentysta” →
  `wizyta`). Edited in the sidebar under the tag list / in settings. Apply on save in the app (QuickCard,
  EventSheet, quick add) and to events pulled from Google; only *add* tags (never remove), and don't re-add
  a tag the user removed by hand from that event. Match case-insensitively on whole words, Polish letters
  included. The planned „!” → `ważne` rule can become the first built-in rule.
- [x] **P2 – Back up app settings in Google Calendar**: settings are growing (hidden tags, tag rules, poll
  interval, sidebar, future theme / tag colours), so store a copy as one hidden event with a parseable
  description (JSON in a fenced block + a human note „Ustawienia Pulsecal — nie usuwaj”).
  - Hide it: all-day event on a fixed far date (e.g. 1 Jan 2000 or 10 years ahead), `transparency:
    transparent`, `visibility: private`; fixed event id (e.g. `pulsecalsettings0`) so it is read/written
    directly by id; skip it in pulls/search/views (filter by that id).
  - Never store the OAuth token; the Client ID is needed before we can read the backup anyway.
  - On a new device: after connecting, offer „Przywróć ustawienia z Google?”. Conflicts: newest
    `updatedAt` wins (whole-object), writes debounced.
- [x] **Tags with uppercase letters** (e.g. „ADHD”, „Praca”). Today `normalizeTag()` in `tags.ts` lowercases
  everything. Change: keep the casing the user typed for display, but compare case-insensitively —
  key = `toLocaleLowerCase("pl")` for dedupe, the hidden-tags filter, `tagColor()`, `#prefix` matching in
  quick add and the Dexie `*tags` index (store tags as typed; `tagStats()` groups by key and shows the most
  common casing). „Praca” and „praca” on two events = one tag. The Google line „Tagi: …” keeps the casing.
  Existing tags are all lowercase, so no migration needed; update the CLAUDE.md convention line.

Versions and commits: see `CHANGELOG.md` and the "Versions and commits" section of `CLAUDE.md`.

Previous sessions: first Cursor IDE (built the MVP), then Claude in a chat session, which did the
code audit and rewrote the data and sync layer, then stopped at the owner's request.
**Start by reading `CLAUDE.md`.**

## v0.63.0: cheer for closing a long-moved entry
- `Win.moves` (cheers.ts): `deleteEvent` passes the event's `moves`, task closes (`patchItem`, `saveWork`) pass
  `taskMoves(item)` = max `moves` of the task's linked events (`tree.events`). `moves >= getMoveThreshold()` →
  tone `long` (gold → green bubble, crossed-out `↷N` chip with a CSS strike animation, 12 sparks, 3 s); epic close
  still wins. Combo badge hidden for `long`.
- Stats gained `unstuck` (closed/deleted with moves ≥ 10, fixed `STUCK`) and `maxMoves`; achievements `unstuck`,
  `unstuck5`, secret `phoenix` (≥ 20). Not retroactive. Checked in the preview by firing `recordWin` directly
  (stats cleared afterwards); not clicked through a real delete.

## v0.62.1: leak audit before publishing
- Tracked files and the whole history (all diffs, author / committer / tagger identities) scanned for keys
  (Google API / OAuth client / tokens / GitHub / private keys), the owner's private e-mail, phone numbers, IPs and
  network names: nothing found. Identities are all the GitHub noreply address. CLAUDE.md no longer names the
  owner or the Windows user path. Older commits still contain the first name (also visible in the GitHub
  username) — not rewritten.

## v0.62.0: zen mode for the „simple step” prompt
- `components/ZenGroom.tsx`: full-screen overlay (z 200, opaque paper, breathing / morphing blob). `promptMoved`
  in App opens it when `getZenGroom()` (else the old full editor with the stuck hint). Settings in `moves.ts`:
  `pulsecal:zen-groom` (default on), `pulsecal:zen-seconds` (default 5, 0–120), both in the settings backup
  (`zenGroom`, `zenSeconds`) and in PrefsSheet → „przenoszenie”.
- Lockout: for `seconds` the skip button / Esc only shake the card (`useAnimate`, no remount so focus stays);
  „zapisz” works only if the title, estimate or steps changed. A window capture keydown listener swallows Esc /
  Ctrl+Enter so nothing underneath reacts. Save → `patchEvent(id, { title, notes, estimate })`; steps are appended
  to the notes as „Kolejne kroki:\n- …”. „nie pytaj przy tym wpisie” → `nudgeOff`.
- A page reload during the lockout drops the overlay (state only) — acceptable.

## v0.61.0: heartbeat on often-moved entries
- `moves.ts` `getMovePulse`/`setMovePulse` (`pulsecal:move-pulse`, default 20, in the settings backup as
  `movePulse`). App passes `movePulse` to DayPanel; `.dx-mv.beat` when `moves > movePulse` (CSS `mv-heart`,
  off with reduced motion / `html[data-anim="off"]`). PrefsSheet input in „przenoszenie” with a live sample.
- Resolved (not a Pulsecal bug): the owner's Google Calendar iPhone app shows at most 30 all-day events per day
  since Dec 2025 (Google Community thread 401406136, no fix from Google). The 2000 → 2099 backup move stays; it
  is harmless.

## v0.60.0: hidden backups moved from 2000 to 2099
- Owner's Google Calendar iPhone app finds every event in search but draws only ~30 in the grid (also new ones,
  from the web too). Hypothesis (unconfirmed): the hidden Pulsecal backups in year 2000 (some with huge
  descriptions, e.g. image data URLs) confuse the app. Owner asked to move them to a future date.
- `sync/google.ts`: `SETTINGS_DAY` (2099-01-01) and `BACKUP_DAY` (2099-01-02) used by `writeSettingsBackup`,
  `itemBody`, `projectBody`, `assetBody`. `moveLegacyBackups(onProgress)` lists items / projects / assets by
  `privateExtendedProperty` + the settings event by id, and PATCHes only start/end of those still in 2000
  (4 at a time). Button in SettingsSheet („Przenieś stare kopie z 2000 r. na 2099 r.”) with progress + summary.
  Reading never looked at the date, so mixed 2000/2099 states are fine; JSON `updatedAt` doesn't change, so the
  incremental pull after the PATCHes changes nothing locally.
- Old app versions on other devices still write 2000 when they save a backup; the button can be run again.
- If the iPhone app still hides events after the move, the next suspect is the size of the backups
  (move them to a separate calendar — needs the `calendar.app.created` scope and a new consent).

## v0.59.0: drag an entry out of the day overview
- App `planDrag` has a third mode „move” (`event` instead of `task`): `startMoveDrag(e, x, y)` from DayPanel
  (`onDragOut`). Same window listeners / `planTargetAt` as task planning; drop → `dropEventAt(e, day, minutes)`:
  month day / all-day band / mini calendar keeps the time of day (all-day keeps its span), a map hour slot sets the
  time (all-day → 1 h timed). Goes through `moveEvent(e, start, end, allDay?)` (moves counter, „P”, nudge) + toast
  with „Cofnij”.
- DayPanel rows: pointer handlers on `.dx-open` (mouse: > 6 px move, touch: 380 ms hold; `dragged` swallows the
  click). While `body.plan-dragging` the `.day-expand` and `.dx-backdrop` are invisible and click-through, so the
  calendar under them is the drop target; the panel stays mounted and comes back after the drop.
- Mini calendar day buttons now carry `data-day`, so they are drop targets for every plan drag (task, epic, event).
- Touch on iPhone not tested (a scroll container may cancel the pointer after the hold).

## v0.58.0: quick assign (epics + tags) in the day overview
- `components/QuickAssign.tsx`, shown by DayPanel instead of the list + grouper while `assigning`
  (button `.dx-assign` in the grouper row, count = rows without epic or without tags). Panel height in this mode:
  `ASSIGN_H` 560. Props from App: `onPatch` (= `patchEvent`) and `onCreateEpic`.
- Queue = ids snapshot when the mode opens / the filter changes (assigning doesn't pull the row from under you);
  a row that disappears (moved, deleted, hidden by the tag filter) is skipped. Local overlay (`local`) shows the
  change at once; every click patches immediately. Auto-advance (170 ms) when the event has an epic AND a tag
  after a click. Prefs `pulsecal:assign-auto`, `pulsecal:assign-missing`, MRU `pulsecal:assign-recent`
  (epics / tags picked here come first). Keys in a window capture listener: Digit1–9 (e.code, Shift = tags),
  Enter / → next, ← back, Esc exits the mode (stopPropagation, so the day panel stays).
- Card transition: AnimatePresence `popLayout` (`.qa` is position: relative), exit 0.12 s.

## v0.57.0: move the whole day
- DayPanel header: `.dx-day-all` „> cały dzień” (ghost button before `.dx-all`) → `shift(dayAll, 1)`, where
  `dayAll` = rows whose start is on the panel's day (multi-day events started earlier stay). Undo = the usual
  `shiftEvents` toast.
- Preview note: the Claude preview pane can come back with empty storage (new pane generation) — the seed and
  the `pulsecal:dev-autoseed` flag are gone. Check at the start and open `/?seed=1` once.

## v0.56.1: deadline counter relative to the event's day
- `DeadlineBadge` now takes `from` (event / draft start) and shows `daysLeft(deadline, from)`; negative = the
  event is scheduled after its deadline. Label for 0 is „0d”. `DeadlineContext.today` is no longer used by the
  badge (kept in the context, App still fills it).

## v0.56.0: slingshot on „>>” + tutorial notes
- `components/Slingshot.tsx`: `useSlingshot()` = one controller per DayPanel (the row of a moved event unmounts at
  once, the fire animation must finish), overlay via portal to <body> (the panel has a transform).
  `sling.bind({from, color, onTap, onPick})` on the „>>” button: pointerdown + 260 ms hold or > 8 px move arms it;
  options +2…+7, 14 on a semicircle (R 116) above the button (below when there is no room; centre clamped to
  the viewport); selection = direction from the arc centre (dead zone 34 px). Up with a selection → `onPick` +
  „fired” animation (320 ms), up without → nothing; the following click is swallowed. Esc (window capture
  listener) cancels without closing the day panel. State kept in a `live` ref too — fast pointer events can
  arrive before a re-render. Stagger only on open (`settled`), because `tr()` drops delays in the fast mode.
- `TUTORIAL-NOTES.md` (Polish): list of hidden gestures/shortcuts for a future tutorial; CLAUDE.md says to add a
  line for every new one.

## v0.55.1: bigger day overview button
- `.m-day-more` (month cell „•••”) 42×26 (phone ≤600px: 34×22), `::after` extends the hit area only towards the
  cell edges (right/bottom), so it doesn't steal clicks from the bars above it.

## v0.55.0: deadline badge + Google-style time field
- `CalEvent.deadline` / `DraftEvent.deadline` = local midnight of the deadline day; Google
  `private.pulseDeadline = "YYYY-MM-DD"` (always sent, "" = none; parsed with `fromIsoDate`). Included in
  `draftFromEvent`, `isDirty`, `withDraft`, saveDraft. Editor field in EventSheet (DateField / native date on iOS).
- `deadline.ts`: threshold `pulsecal:deadline-days` (default 7, settings backup `deadlineDays`), `daysLeft`,
  `deadlineColor` (blue above the threshold, hue 38 → 0 below, dark red when late), labels. `DeadlineContext`
  ({days, today}) is provided in App because the calendar views are memoized — context reaches through memo.
  `DeadlineBadge` sits at the start of the title in CalendarMap (timed + all-day), MonthView `ChipBody`, DayPanel rows.
- `components/TimeField.tsx`: 24 h combobox (text input + 15-min list, `from` = end field with durations),
  `parseTime` accepts „9”, „930”, „9:30”, „9.30”, „9h30”. Enter/Esc stop propagation (don't save/close the sheet);
  `skipBlur` avoids a second commit on blur. Used in EventSheet (desktop branch) and PrefsSheet (productive hours).
  iOS keeps native `datetime-local`.
- Dev seed: a few events have `deadline` (12, 2, 5, −1 days).
- Dev note: a two-step file write once left Vite serving a stale module (ReferenceError for a new import);
  `touch` the file + reload fixes it.

## v0.54.1: day overview survives the move prompt
- `promptMoved` no longer calls `setDayPanel(null)`. The day panel renders only while `!draft`, so it hides
  during the prompt editor (like opening an event from it) and comes back, remounted for the same day, when the
  editor closes.

## v0.54.0: own project image + art resize
- `ProjectArtKind` gains "custom"; `Project.image` = {id, w, h} → Dexie v6 table `assets` (`ProjectAsset`:
  data URL, w, h, pending, remote 0/1/-1). `imageUpload.ts`: `uploadProjectImage(file)` draws to a canvas,
  longest side 640 → 512 → … → 256 until the data URL is ≤ 150k chars; WebP, or PNG/JPEG where the browser can't
  encode WebP (Safari). `dropProjectImage(id)` deletes a replaced image unless another project uses it
  (deleting a project keeps its image, so „Cofnij” works; orphans are possible but small).
- Backup: one hidden event per image, id `pulseimg<id>`, `private.pulseType=asset`, JSON with the data URL
  (`assetBody`/`applyRemoteAsset`/`pullAssets`/`pushAssets`). A 4xx other than 401/403/429 marks it `remote: -1`
  (kept local, not retried, one error notice). The description size limit of Google events is not verified —
  if real users hit `remote: -1`, lower `MAX_DATA` in imageUpload.ts.
- `Project.artScale` (default 1, clamped by `clampArtScale`: 0.35 … fits the canvas, max 2.4). `artBox(p, scale)`
  grows around the fixed `ART_CENTER`; custom images fit 440×380 at scale 1. Resize = `.pj-art-handle` at the
  box's bottom-right corner (drag kind "art" in ProjectsView; `artLive` holds the live / just-dropped scale).
  `commitScale` also moves every arrow end with `scaleAboutArt`, so arrows stay on the same spot of the art.
  Car/person anchors scale with the box (`defaultArrowTarget(p, from)`); custom art has no anchors → nearest
  point of the box, 20% inwards.
- `ProjectArt` custom = two `<img>`: grey base + colour copy with an animated `clip-path: inset(…)` from the bottom.

## v0.53.0: projects (art + epics around it) and the progress peek
- `Project` (types.ts): title, description, `art` ("car" | "person"), `pins` [{epicId, x, y, arrow?}], order.
  Dexie v5 table `projects`; every change via `saveProject()` / `changeProject(id, fn)` (serial chain, reads
  fresh from the DB) in `projects.ts`. Backup like items: hidden all-day event 2000-01-02, id
  `pulseproj<id>`, `private.pulseType=project`, JSON in a ```json block (`projectBody`/`applyRemoteProject`/
  `pullProjects`/`pushProjects` in sync/google.ts; routed in `applyRemote` by prefix; full pull lists them).
- Starters „Auto” / „Ja”: fixed ids `starterauto` / `starterja`, created once per device (localStorage
  `pulsecal:projects-started`) only when the table is empty, with `pending: 0` and `updatedAt: 1`, so a second
  device never overwrites a real copy in Google — it just pulls it.
- Canvas: logical 1000×660 (`CANVAS_W/H`), scaled as a whole (`scale` 0.5–1.2 from the wrapper width; phone
  scrolls sideways). Pin x/y = card centre. Art box is centred (`artBox`), 1:1 with the SVG viewBox of
  `ProjectArt.tsx`. Pointer drag with capture on cards and on arrow ends (`touch-action: none`), `held` keeps the
  dropped position until the live query confirms it. Arrows: `elbowPath()` (H/V/H or V/H/V from the card edge),
  default end = nearest `ANCHORS` point of the art.
- Progress: `projectProgress()` sums `progressOf()` of pinned epics, skipping an epic whose ancestor is pinned.
  `ProjectArt` fills the silhouette band (`fill: [top, bottom]`) via a framer `motion.rect` clipPath; the clip
  id comes from `useId()` with everything but `[A-Za-z0-9_-]` stripped (React 19 ids break `url(#…)`).
- Peek: `peekProjectOf(epicId)` in App is called BEFORE the change is saved (patchItem / saveWork on → done,
  deleteEvent with `epicId`); it stores `from` = progress before, and `ProjectPeek` shows the live progress after
  ~0.4 s. Side = opposite of the open day panel (`dayPanel.from` centre), default right; not shown in the projects
  view. Auto-closes after 4.8 s (paused on hover).
- Not done / ideas: more arts (house, bike…), own uploaded image, a cheer/achievement for a finished project,
  dragging an epic from the sidebar onto the canvas.

## v0.52.0: new app icon (calendar, Google-like colours)
- Owner: the old icon (orange blob on paper) got lost in peripheral vision and looked like a shop logo.
  New: white tile, blue calendar sheet with rings, four blobs in red / yellow / green / blue. Original drawing,
  not Google's logo (no „31”, no coloured corner edges) — keep it that way.
- Source = `scripts/icons.py` (Python + Pillow, 4× supersampling): writes `public/favicon.svg`, `icon-192.png`,
  `icon-512.png` (rounded tile, transparent corners, drawing zoomed 1.12), `icon-maskable-512.png` (full bleed,
  zoom 1.0 so it fits the 40% safe circle) and `apple-touch-icon.png` (full bleed, RGB). Manifest's maskable
  entry now points at `icon-maskable-512.png`. Theme colours unchanged.

## v0.51.0: move prompt every N moves since the last one, per-event off switch
- `moves.ts`: `moveStep(prev, nextStart)` → `{ moves, nudge }`; the prompt fires when `moves - base >= N`, where
  `base = min(nudgedAt ?? floor(prevMoves / N) * N, prevMoves)` (the fallback keeps the old 10/20/30 rhythm for
  events from before `nudgedAt`). `moveFields(step)` stores `nudgedAt = moves` with the prompting move.
  All four move paths in App (saveDraft, planEvent „P”, moveEvent, shiftEvents) use it; shiftEvents prompts
  (and stamps `nudgedAt`) only for the first event.
- `CalEvent.nudgedAt` / `nudgeOff` ↔ Google `pulseNudgedAt` / `pulseNoNudge` (always sent, "" = on).
  `applyRemote`: `nudgedAt` = max of both; `nudgeOff` stays local for recurring instances (never pushed).
- Fix in `applyRemote`: a move made in Pulsecal on another device already raised `pulseMoves`, so the pull
  only adds +1 when the start moved to another day AND Google's counter did not grow (moved in Google itself).
- UI: `components/MovesHint.tsx` („↷ przeniesiony N×” + `.nudge-toggle`) in QuickCard and EventSheet; the stuck
  hint has „nie pytaj przy tym wpisie”. Toggle = `patchEvent(id, { nudgeOff })` (saved at once, not via the draft).
  The context menu's „Edytuj” now clears `stuckId`.

## v0.50.0: day group focus (priority)
- `DayGroup.focus` (at most one, never "rest"; enforced in `cleanGroups`, persisted + settings backup).
  `groupOf` returns the focused group when it matches, otherwise the first matching group as before.
  `toggleFocus(groups, id)` in `dayGroups.ts`; DayPanel header button `.dx-focus` (◎ / ◉) in `.dx-gactions`,
  always visible when on; `.dx-group.focus` has a stronger outline.

## v0.49.0: always-on local server
- `scripts/serve.mjs` (no deps beyond vite): builds the latest commit (separate `GIT_INDEX_FILE` +
  `checkout-index` into `.serve/src` inside the repo, so bare imports resolve to the repo's `node_modules`),
  `vite build --outDir .serve/next`, stops the preview server, swaps `next` → `current`, starts `vite preview`
  (`configFile: false`, port 5173 strict, host). Polls `git rev-parse HEAD` every 10 s; a failed build keeps the
  old version and is not retried until HEAD changes or `serve:rebuild`. PID file is checked against the process
  command line (PIDs get reused after reboot).
- Autostart: `Pulsecal server.lnk` in `%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup` → hidden
  `powershell Start-Process node … run` (no VBScript: Windows is phasing it out). Tested: install, shortcut
  launch, manual rebuild, stop, rebuild on a new commit.
- `npm run dev` moved to port 5174 (`strictPort`, ignores `.serve/`); `.claude/launch.json` uses 5174, so the
  preview pane's test data now lives on origin `localhost:5174`.

## v0.48.1: GitHub README, public repo
- `README.md` rewritten in Polish for GitHub (features, mermaid diagram of the sync, setup, Google OAuth
  client steps, iPhone/HTTPS, privacy, limits, structure). No licence (owner's choice).
- Repo is public at https://github.com/tomaszrybicki/pulsecal. History was rewritten before the first push:
  author/committer/tagger e-mail → `28840025+tomaszrybicki@users.noreply.github.com` (also the repo-local
  `user.email`). Next natural step: deploy to GitHub Pages (HTTPS) so the iPhone PWA + Google login work.

## v0.48.0: cheers and mini achievements
- `cheers.ts`: `recordWin({kind: "done"|"delete", source: "event"|"task"|"epic"})` updates stats
  (localStorage `pulsecal:wins`, per device, NOT in the settings backup — counters change on every win, which
  would make the backup differ between devices on every session), session combo (≤ 2 min between wins),
  checks `ACHIEVEMENTS` (`goal(stats)` → [have, need]) and emits a `Cheer` to `onCheer` listeners.
  Mode `pulsecal:cheers`: all / awards / off.
- Called from App only on user actions: `deleteEvent` (covers day overview, editor, menu), `deleteWork`,
  `patchItem` (status → done: list, board, status select) and `saveWork` (WorkItemSheet). The automatic
  status from links (event ended → task done) does not count. Undo does not take a win back.
- Events have no "done" state, so for calendar entries only deleting counts.
- `Cheers.tsx` in App next to `Toast`; `PrefsSheet` → `Achievements` section (mode + expandable list).

## v0.47.0: day overview — next row stays under the cursor, „!” for important, denser
- `DayPanel`: `takeAway()` before `onShift`/`onDelete` (row „>”/„>>”/„×”, group „>”, „> wszystkie low priority”):
  `gone` map (id → start at click; hides rows at once, pruned when `events` no longer has that id+start),
  `floor` ref (panel height never shrinks after a removal → top stays), `minContent` (content min-height when
  scrolled near the bottom, so the scroll position doesn't clamp). `grouped` ref: once group headers were shown
  they stay until close (no jump when only „pozostałe” is left). Group sections animate layout only while a
  group is dragged (`dragging` state, `transition` instant otherwise). App keys the panel per day.
- `.dx-bang` badge for `isUrgent()` rows; denser rows/groups (`ROW_H` 25, `GROUP_H` 30, CSS heights/gaps).

## v0.46.0: faster "szybkie", new "minimalne"
- `motionPrefs.ts`: `FAST` 1.7 → 2.4; new mode `min` = like fast, but `dayInstant()` / `trDay()` make the day
  overview (`DayPanel`) instant (initial false, duration 0). `off` still skips everything globally.

## v0.45.0: epic groups include sub-epics
- `EpicInfo.ancestors` (parent epic ids, nearest first; `ancestorIds()` in `work.ts`, built in App's `epicInfo`).
  `inGroup`/`groupOf` take an optional `parents(epicId)`; an epic group matches its own entries and those of
  any descendant epic. First matching group still wins, so a sub-epic group placed above keeps its entries.
- „Grupuj…” lists nested epics by path („Zdrowie › internista”).

## v0.44.0: colour per day group
- `DayGroup.color` (#rrggbb, validated in `cleanGroups`; none = auto: tag / epic colour, "quick" green,
  "rest" neutral). `DayPanel`: `.dx-gcolor` dot in the group header → `.dx-paint` row (auto + `PALETTE` +
  green); `painting` state in DayPanel (adds `PAINT_H` to the target height). `.tinted` class = group has a
  colour (a coloured "rest" gets the bubble look).

## v0.43.0: faster click → window, animation setting
- `src/motionPrefs.ts`: `AnimMode` full / fast (default) / off, localStorage `pulsecal:anim` (per device, not in
  the backup). `tr(t)` scales a framer transition (fast: stiffness ×k², damping ×k, durations ÷k, no delay;
  off: duration 0); `animOff()` → use `initial={false}`; `applyAnimMode()` (main.tsx) sets
  `MotionGlobalConfig.skipAnimations` and `html[data-anim]` (off → CSS animations/transitions none).
  `sheetMotion.ts` presets are now functions (read the mode at render). New framer transitions: wrap in `tr()`.
- `src/memoView.tsx`: `memoView(Comp)` = memo + stable proxies for function props (always call the latest).
  Used for `MonthView`, `CalendarMap`, `Sidebar`; App's inline callbacks no longer re-render them. Keep
  non-function props stable (useMemo) or memo is lost: `sideViewSwitch` memo, `openEpicFromTag` useCallback,
  `withDraft` returns the same array while the opened event is unchanged.
- Measured (dev build, month view): click → window in DOM 46–57 ms → 9–12 ms (MonthView 26.6 ms → skipped,
  Sidebar 6.5–11 ms → skipped).

## v0.42.0: groups in the day overview
- `src/dayGroups.ts`: `DayGroup` (`quick` / `rest` / `tag` / `epic`, `collapsed`), localStorage
  `pulsecal:day-groups`, `cleanGroups` (always has `rest`), `groupOf` = first matching group, `reorderVisible`
  (visible groups take their old slots in the new order, hidden ones stay put). In the settings backup
  (`AppSettings.dayGroups`); App holds `dayGroups` state (in the backup deps) and passes `groups`/`onGroups`.
- `DayPanel`: `Reorder.Group` of `GroupSection`s (drag only from the ⠿ grip via `useDragControls`; order kept
  locally during drag, saved on drag end). Only groups with entries are shown (plus the one just added); only
  "rest" → plain list without headers. `Grouper` footer: suggestions (tags, epics, "5 min"), Enter = first
  match or a new tag group from the typed text; "twoje grupy" chips remove groups.
- Synthetic drags in a hidden preview pane need stepped pointer events with pauses (rAF ~2 fps).

## v0.41.0: "na szybko" bubble in the day overview, faded low priority
- `DayPanel`: entries with `estimate === ESTIMATES[0]` (5 min) render first in `.dx-quick` (own `<ul>`), the rest
  below in time order; the scroll container is now `.dx-body`. Header count splits off low priority.
- `isLowPriority()` moved to `tags.ts`; month chips (`.m-ev.low`) and map blobs (`.event-blob.low`) get
  opacity 0.45 + `saturate(0.3)`, full on hover/focus (not while drag-source/ghost). Day-panel rows: `li.low`.
- Dev seed: a few more day+2 entries (two with estimate 5, more low priority). Old seed in a preview needs
  `?seed=0` then `?seed=1` to pick them up.

## v0.40.0: day overview expands out of the day cell
- `DayPanel` no longer uses `SheetFrame`: fixed `.day-expand` animated by framer-motion from the cell rect
  (`from`, measured in App from `.m-day[data-day]`) to a wide rect centred over `.m-weeks` (`area`), and back on
  exit; content fades in after. Own `.dx-backdrop` (z 18/19, below sheets so EventMenu stays on top).
- Rows: single line `.dx-*` (30 px). `dayOrder` now sorts timed entries by start time.
- Note for browser checks: with the preview pane hidden, rAF runs ~2 fps, so animations look stuck.

## v0.39.0: drag the epic banner between days
- `hooks/useHoldDrag.ts` (mouse: 6 px move or leaving the element with the button down; touch: hold) shared by
  `PinnedRow` and `EpicBanner`; `wasDragged()` swallows the click that ends a drag. Views pass `onDragEpic`
  (App `dragEpic` → `startPlanDrag(epic, x, y, "show")`).

## v0.38.0: epic banner on the calendar, "dziś" from tasks
- `WorkItem.showOn` (local midnight, item backup). App `epicBanners` (`Banner[]`: title, colour, day, subtree
  tasks — not done first) → `MonthView` / `CalendarMap` `banners` + `onOpenEpic`.
- `EpicBanner.tsx`: two-row button, ticker = two copies of the task run in `.eb-track`, CSS `translateX(-50%)`
  loop (`--ticker-dur` from text length), paused on hover, static with reduced motion.
- Month: `layoutWeek(..., reserved)` pre-fills two lanes per banner at the top of the day; `perDay` counts them.
  Map: banners at the top of `.allday` cells.
- Drag: `PinnedRow` (mouse: 6 px move; touch: 380 ms hold) → `onDragEpic` → `startPlanDrag(epic, x, y, "show")`
  (same drag engine as tasks; `mode: "show"` → `showEpicOn()` with undo instead of a draft).
- WorkItemSheet: „na kalendarzu” field for epics. `goToday` leaves the tasks view.

## v0.37.1: test data only in the Claude preview
- `DevSeed` settings section removed. `main.tsx` (dev only, dynamic import → not in the prod bundle) calls
  `devAutoSeed()`: `?seed=1` sets `pulsecal:dev-autoseed`, `?seed=0` clears it and removes seed data; with the
  flag, missing seed data is added on every load. The preview pane already has the flag.

## v0.37.0: no "nowy wpis" button, compact tags, delete tag, map wheel fix
- Sidebar: `side-actions` / `onCreate` removed. Tag row actions live in `.tag-actions` (absolute overlay on
  hover for fine pointers, in flow on touch); `.tag-painted` marks painted tags; `tag-del` (not for
  `DEFAULT_TAGS`) → App `deleteTag()` (like `renameTag`: events incl. past, hidden filter, colour, paint,
  rules; undo restores snapshots).
- CalendarMap wheel over an overflowing `.allday` cell: native scroll only while the cell can scroll in that
  direction, otherwise dates scroll (it used to get stuck). `landAtEnd` ref: stepping back a week range lands
  at the end of the previous range.

## v0.36.0: hold "zaplanuj" to drag a task onto the calendar, "?" estimate
- `PlanButton` (TasksView, also used in WorkItemSheet): click → `onPlan`; hold `HOLD_MS` 380 without moving →
  `onPlanHold(task, x, y)` → App `startPlanDrag`.
- App plan drag: switches to `lastCalView`; TasksView stays mounted inside `.tasks-host` (display none) so the
  pressed element stays in the DOM (touch keeps its pointer); `body.plan-dragging` hides sheet backdrops.
  Window pointermove / pointerup / pointercancel / Esc. Drop target via `elementsFromPoint` → `[data-day]`
  (`.m-day`, `.allday`, `.hours`; `.hours` → minutes from y). Drop → draft (all-day or timed) with
  `taskId` / title / epic, anchored at the drop point. `.plan-over` marks the hovered day, `.plan-ghost` follows.
- `UNKNOWN_ESTIMATE` (-1) is draft-only; `storedEstimate()` drops it when saving (saveDraft, EventMenu).
- Estimate picker moved right under the title (QuickCard, EventSheet).

## v0.35.0: P never in the past, "zaplanuj" on task rows
- `planEvent` / `planDraft` search from `max(event day, today)`; `findFreeSlot` already starts at now for today.
- `WhenChip onPlan` → „+ zaplanuj” for unscheduled, not-done tasks (TasksView list, prop `onPlanTask`);
  WorkItemSheet epic contents rows have the same button (`.wk-open` + `.jr-plan`).

## v0.34.0: map restyled like Google Calendar
- Flat grid: `.map-scroll` overrides at the end of index.css (`--map-line`, `--today-tint`, `--past-tint`);
  heads / band / hours share a 1px `border-left` per day, heads and band are opaque (no bleed-through).
- `dayClass(d)` → " today" / " past" on `.day-head`, `.allday`, `.hours`; past events dimmed.
- Head markup: `.dh-wd` + `.dh-num` (formatDayHeading no longer used here).
- `snapTo` scrolls to the day *before* the focus day (yesterday next to today). With a week selection the
  range starts at its own first day, so yesterday may be outside it.
- Band collapse: `.band-toggle` (`pulsecal:allday-collapsed`, collapsed height `BAND_COLLAPSED_H` 64 px).

## v0.33.0: time estimate on entries
- `CalEvent.estimate` / `DraftEvent.estimate` (minutes; 120 = "2h+"), Google `private.pulseEst` (always sent,
  "" clears). `EstimatePicker` in QuickCard (no label), EventSheet („Estymata”), EventMenu (`onPatch`).
  `EstSuffix` after titles in map / month / day panel.
- `prefs.ts getRequireEstimate()` (`pulsecal:require-estimate`, in settings backup): new drafts can't be saved
  without an estimate (QuickCard/EventSheet `needEst`, `saveDraft` guard); `createFromSearch` opens a draft
  instead of saving directly.
- `work.ts remainingEstimate()` → `Remaining` (TasksView group head, WorkItemSheet) and pinned epics
  (`PinnedEpic.remaining`); `WhenChip` / „kalendarz” field show the estimate.

## v0.32.0: map — sticky all-day band, centred on now, orbit dot, short events
- CalendarMap: `.allday` cells and `.allday-gutter` are sticky under the day heads (`--head-h` = `HEAD_H` 50,
  `--allday-h` = ratio × (scroller height − heads), ResizeObserver). Ratio in `pulsecal:allday-ratio`
  (0.1–0.8, default 0.5), `band-grip` drag / double-click reset. `.map-corner` covers hour labels at top-left.
  Wheel over an overflowing band scrolls the band. Drag auto-scroll top edge = heads + band.
- `snapTo` centres now's time-of-day in the visible hours (below the band); also re-runs once after the first
  height measurement.
- Timed blobs: `blobHeight()` = real height − 2 px gap, min 16 px; `< SHORT_BLOB_H` → `.short` single line.
- Now dot: `.now-orbit` wrapper (translate + scale keyframes) around `.now-blob` (morph), `.now-orbit-ring`.

## v0.31.0: epics contain only tasks; tasks may have calendar events
- `WorkItem.eventId` / `seriesId` / `statusManual` (all in the item backup). `DraftEvent.taskId` („zaplanuj” on a
  task: `saveDraft` links the task *before* saving the event so reconcile doesn't create a second task).
- `links.ts reconcileLinks(now)` (App effect on items / epicEvents / linkedEvents / minute tick, serialized with
  refs): event with epic and no task → task with id `linkedTaskId("ev:"+id)` / `("series:"+sid)` (revives a
  soft-deleted one). Pair diverged → newer `updatedAt` wins; event newer with no epic → task dropped. Auto status
  for single-event tasks. Series: task wins; instances get `epicId` via `db.events.put` (never pushed); only
  instances with an explicit epic newer than the task can move it. `unlinkSeries()` when an instance's epic is
  cleared in UI (saveDraft / patchEvent).
- `buildTree(items, events)`: `tree.events` = task id → linked events. `progressOf` counts tasks only.
  App passes `epicEvents` + `linkedEvents` (bulkGet of task eventIds).
- `deleteWork` runs in one Dexie transaction (clears linked events' epic) so reconcile can't revive the task.
- UI: `WhenChip` (TasksView rows/cards), `HelpButton` „?”, WorkItemSheet „kalendarz” field, auto-status hint.
- Hover: `.m-ev:hover` / `.allday-blob:hover` get extra right padding (epic tag slides left, buttons free).
  Dark theme: thicker outline on `.m-ev.timed`.

## v0.30.0: default tags, "low priority" day move, P rolls to the next day
- `tags.ts`: `LOW_PRIORITY_TAG`, `DEFAULT_TAGS` (with default colours used by `tagColor` when no custom colour),
  `withDefaultTags()` merges them into App's `tagList` (count 0) → sidebar + suggestions.
- DayPanel: `isLowPriority`; „> wszystkie low priority” shifts only those (rows get `.low`).
- P click (`planEvent`/`planDraft`) uses `slotFrom()` = `slotOn()` for the day and then up to 13 following days;
  a different day counts as a move (`countMove` + threshold prompt). Day moves of P events (drag, „>”)
  still use the target day only.

## v0.29.0: dev test data
- `devSeed.ts`: `seedTestData()` (re-creates), `clearSeed()`, `hasSeed()`. Events and items get ids starting
  with `SEED` = "5eed" (still 32 hex, valid Google ids) and `pending: 0`, so they stay local until edited.
  Dates are relative to today. UI: `DevSeed` section in `PrefsSheet`, rendered only when `import.meta.env.DEV`
  (tree-shaken out of the production bundle — checked).
- Use it for browser checks instead of hand-made `test-*` rows.

## v0.28.0: P on every day move, × on popups, clickable epic label
- `moveEvent` re-slots P events on any day change (map drags too); `saveDraft` re-slots when the date of an
  existing P event changed in the editor. `useOptimisticMove` now drops its override as soon as the DB row
  differs from the pre-drop position (re-slotted events used to show the dropped time for up to 4 s).
- `SheetFrame closable` → `.sheet-x` (calls `onDismiss`): QuickCard, EventSheet, EventMenu, DayPanel.
- DayPanel `onPlan` (P button per row, always shown). `EpicOpenContext` (App `openEpicFromTag`) makes
  `EpicTag` a clickable span (stops pointerdown so it doesn't start a drag).
- Move threshold was already "every N" (`crossesThreshold`); only the settings wording changed.

## v0.27.0: settings sheet, "P" auto-slot, epic combobox, filled month chips
- `prefs.ts` + `PrefsSheet` (sidebar „ustawienia”): productive hours (`pulsecal:prod-from/to`, minutes),
  P slot length (`pulsecal:slot-min`), move threshold (moved out of `SettingsSheet`), always-full editor
  (`pulsecal:always-full`, per device; App `editorMode`). Hours + slot are in the settings backup.
- Move threshold crossed → `promptMoved()`: warn toast + full editor with `stuck` (hint, title autofocus).
  `MovePrompt` and the steps helpers were removed.
- `CalEvent.autoSlot` („P”, Google `private.pulseAuto` "1"/"" always sent). `PlanBtn` (DelBtn.tsx) on hover in
  map/month (`eventActions.onPlan`, desktop), `plan-toggle` in EventSheet (`planDraft`). `findFreeSlot()` =
  earliest gap in productive hours avoiding timed events (today: from now, 5-min steps). Re-slot on day
  moves only: `moveEvent(..., reslot=true)` from MonthView and `shiftEvents`; map drags keep the dropped time.
- `EpicPicker` is a combobox (input + in-flow `.ep-list`): Enter picks exact/highlighted epic or creates one.
- Month view: non-bar chips get `.timed` (filled + inset outline).

## v0.26.0: "2 tyg." view chip, default view
- `ViewChip` (bottom of App.tsx): chip + hover star `chip-default`. „2 tyg.” = `weekSel {start: startOfWeek(focus),
  weeks: 2}` + month view; the extra „N tyg.” chip shows only for other selections.
- Default view per device in localStorage `pulsecal:default-view` ("map" | "month" | "2w"), read once for the
  initial `view` / `weekSel` state. Not in the settings backup on purpose.

## v0.25.0: sidebar feature links, pinned epics
- Sidebar is a flex column; `.side-nav` (margin-top: auto) at the bottom: „kalendarz” (back to `lastCalView` ref
  in App), „zadania i epiki” (open task count), „motyw” (theme seg). The „zadania” chip left the top bar.
  New features should get a link here.
- `WorkItem.pinned` (item backup). Pin: `jr-epic-pin` in `EpicPanel` (via `onPatch`), `ji-pin` in
  `WorkItemSheet` (`saveNow`, saves immediately). Sidebar `PinnedRow`: task ratio → `progressColor()`;
  `almost` (≥ `ALMOST_DONE` 0.8) pulses; `sleepy` = `lastTouched()` (max `updatedAt` in the subtree) older
  than `SLEEPY_DAYS` 7 → breathing bar + floating zZz. Reduced motion → static.
- Note: the PC-N numbering migration re-saves items without `num` (bumps `updatedAt`).

## v0.24.0: comments on tasks and epics
- `WorkItem.comments?: WorkComment[]` (`{id, text, at, edited?}`), stored newest first; in the item backup JSON
  (`ItemData.comments`, validated in `parseItem`). The whole item JSON lives in one event description, so very
  long comment threads make that description big (not tested against Google's size limit).
- `Comments.tsx` in `WorkItemSheet`: comment changes save immediately (`setComments` → `onSave`); the unsent
  draft is kept in the sheet (`note`) and `commit()` turns it into a comment on close/navigation.
- `CommentCount` (exported from `TasksView`) on list rows and board cards; task search includes comments.

## v0.23.0: Jira-like tasks view, priority & custom fields
- `TasksView` rewritten: `EpicPanel` (filter), toolbar (search, group, sort, hide done, "pola"), `ListView`
  (CSS-grid table, groups by epic/status/priority), `BoardView` (HTML5 drag & drop between status columns;
  touch has no drag — status is changed in details). View prefs in localStorage (`pulsecal:jira-*`).
- `WorkItem`: `num` (key `PC-N`, `nextNum` + `lastNum` ref against duplicates; old items numbered once by an
  effect in App), `priority`, `due` (local midnight), `estimate`, `fields` (custom values). All in the item backup.
- Custom field definitions: `work.ts` `getWorkFields/setWorkFields` (`pulsecal:work-fields`), settings backup
  `workFields`.
- `patchItem(id, patch)` in App chains writes and reads the current DB row (fast clicks don't lose updates).
- Old `.wk-row`/`.tasks-*` CSS from v0.22 is now unused (left in `index.css`).

## v0.22.0: tasks and epics („zadania”)
- New view `tasks` (`TasksView`), details `WorkItemSheet`, model in `work.ts`, Dexie v4: `items` table +
  `epicId` index on events. Events get `epicId` (EventSheet field, EventMenu select, label via `EpicTag`).
- Progress = done tasks + past linked events, recursive over sub-epics (`progressOf`).
- Google backup: one hidden event per item (see CLAUDE.md conventions). Deletions travel via cancelled events
  (`showDeleted=true`), never by absence. Tested in the preview without Google; **not tested against real
  Google** (item backup, `pulseEpic` on events).
- Ideas not built: drag & drop ordering, due dates on tasks, a kanban board by status.

## v0.21.0: rename tag, „koloruj”, dots on the left
- Sidebar tag name is a button → inline input; `renameTag(from, to)` in App rewrites every event with that
  tag key (all dates; recurring instances local-only), moves hidden filter / custom colour / paint flag / rules,
  undo restores snapshots. Same-key rename = casing change only.
- `tags.ts`: paint tags (`pulsecal:tag-paint`, in settings backup as `paintTags`). `shownColor(e)` is display
  only — views use it instead of `e.color`; never save it into the event.
- `TagDots` now sits before the title (month chips, map blobs).

## v0.20.1: recurring series changed in Google
- Bug: a series edited in GCal („all events”) didn't show in Pulsecal. Incremental pull used `singleEvents=true`
  + `updatedMin`; changing the series time changes instance IDs, so old copies stayed until the 10-min full pull.
  Also tag rules / „↻” PATCHed instances, which detached them from the series in Google.
- Fix: `pullSince` lists changes with `singleEvents=false` (no time bounds); a master with `recurrence` →
  `reconcileSeries(masterId, meta.from, meta.to)`; a cancelled master → `dropSeries`. Instances store `seriesId`.
  Rule tags on instances are local only (`pending: 0`), also in `applyRulesToAll`.
- Not verified against real Google (only `npm run build`). Instances detached earlier stay detached in Google.

## v0.20.0: refresh tags + „!” as a rule
- `TagRule.kind`: `"word"` (default, whole word in title/notes) or `"start"` (title starts with). `ruleMatches(rule, title, notes)`.
- `autoTags()` is gone; „!” → `ważne` is `DEFAULT_RULES[0]` (`id: "default-bang"`), added once per device
  (`pulsecal:tag-rules-defaults`). Old settings backups (no `rulesV`) get it re-added on restore.
- Sidebar „↻” and the rules sheet button run `applyRulesToAll`: events with `end >= start of today`, undo toast.
- Right-click menu (`EventMenu`) has an „OK” button that closes it.

## 0. Update 2026-11-15 (Claude Code session)
- Initial commit made (`9a8ae06`, the Cursor MVP + handoff notes).
- **Steps 1–3 are done** and `npm run build` passes. The `handoff/wip/src` files now live in `src/`
  (the stale `handoff/wip` copy was deleted in v0.5.0).
- `src/hooks/useGoogleSync.ts`: polling (min 10 s), visibilitychange, online/offline, debounced
  `requestSync()` after local edits, token-expiry timer → `expired`, `connect()` (sync in onClick),
  `notice` for toasts. `components/SyncIndicator.tsx` + `components/Toast.tsx` added.
- `syncNow` change: one failing event no longer blocks the queue/pull; `SyncResult` has `failed`/`pushError`.
- Settings: calendar is switched only on commit (blur/Enter, with confirm), with a `listCalendars()` dropdown
  when connected. Poll interval commits on blur.
- App: `useNow(30_000)` instead of 1 s; event range covers the whole 42-day grid in month view;
  EventSheet uses `parseLocalInput` and keeps the duration when the start changes.
- Fixed: map view opened with today scrolled under the sticky hour gutter (`scroll-padding-left`
  + DOM-based scroll target).
- Smoke-tested in a browser (Dexie v2 migration, local save with `pending=1`, settings sheet).
  **Not tested against real Google yet** (needs a Client ID): connect, push, pull, expiry, calendar switch.
- Next: step 4 (navigation).

## 0b. Update 2026-11-15, part 2: GCal parity (owner priority)
The owner's priority: easy **adding, moving (every view), renaming, event names in month view**,
and later **quick action buttons**. Done:
- **Month view rewritten** (`MonthView.tsx`): GCal-style week rows with lanes. Multi-day/all-day events
  are spanning bars, timed ones are "dot + time + name" (phone: tinted pills, name only). Overflow → "+N więcej".
  Lane capacity is measured (ResizeObserver). Weeks entirely in the next month are skipped.
  Tap empty day area → quick add (all-day by default, like GCal's "Add time"); tap the day number or "+N" → map view.
- **Drag & drop** (`hooks/useDragGesture.ts`): mouse after 4 px, touch after a 280 ms hold (non-passive
  `touchmove` on window + `preventDefault`), Esc cancels, auto-scroll near edges, swallows the click after a drop.
  The touched element must stay mounted, so views draw a separate **ghost** (`.drag-ghost` / `.m-float`)
  and fade the source. `hooks/useOptimisticMove.ts` holds the new position until liveQuery catches up + "squish".
  Map: move timed (15-min snap, across days), resize via the bottom handle, move all-day across days.
  Month: move to another day (keeps the time of day).
- **QuickCard** (`components/QuickCard.tsx`): GCal-like popover as a compact bottom card: title input,
  when-label, "+ godzina"/"cały dzień" toggle, colors, Usuń/Więcej/Zapisz. Used for new entries (slot tap,
  all-day row tap, month day tap, dock pill) and for tapping an existing entry (rename in place; tapping
  outside saves edits of existing entries, discards new ones). **Quick action buttons go into `.quick-actions`.**
- The draft is drawn live in the views (`withDraft()` in `src/draft.ts`, id `__draft__`, dashed outline).
- EventSheet: "Cały dzień" toggle with date inputs. All sheets have exit animations (`sheetMotion.ts`).
- ‹ › next to the month label: month view ±1 month, map ±7 days.
- Event blobs: radius-only `blob-soft` morph (no translate/rotate), `prefers-reduced-motion` respected.
- Tested in the in-app browser with a mouse (month drag, map move/resize, quick add, rename, phone layout).
  **Touch long-press drag not tested on a real iPhone yet.**

## 0c. Update 2026-11-15, part 3
- Corner stretch: month chips have a right-edge handle (`.m-resize`, extends the end by whole days, keeps
  the end time); map timed events have a bottom-right corner (`.resize-corner`, same logic as the bottom
  handle: the column under the pointer sets the end day); map all-day events have a right edge (`.resize-edge`).
- Desktop (`DESKTOP_QUERY`): clicking an event opens the full EventSheet directly. On ≥900 px all sheets are a
  right-side panel. EventSheet: outside click / Esc → `dismissDraft` (saves edits of existing), "Anuluj" discards.
- `FEATURES.md` added (owner-facing description + feature log, in Polish). Keep it updated.
- Open idea: timed events ≥ 24 h could move to the all-day row like GCal does.

## 0d. Update 2026-11-15, part 4: sidebar + tags
- **Sidebar** (`Sidebar.tsx`): ☰ toggles it. Docked column on desktop (`DESKTOP_QUERY`, open state in
  localStorage `pulsecal:sidebar`), fixed drawer otherwise. Top `.side-actions` is where future function
  buttons go. On phones the mapa/miesiąc switch lives in the drawer (topbar had no room).
- **MiniCalendar**: pointer capture + `elementFromPoint`; same-day click → `onPickDay`, drag across days or
  week numbers → `onPickWeeks(start, n≤6)`. App holds `weekSel`; `mapDays` / `gridWeeks` derive from it,
  `CalendarMap` now takes `days` + `focusDay`, `MonthView` takes `weeks` + `month` (null = range, no dimming).
  ≤ 7 days → `.grid.fit` (columns fill width via `cqw`; `.map-shell` is a size container).
- **Tags** (`tags.ts`, `TagInput.tsx`): see CLAUDE.md conventions. `tagStats()` in db.ts reads the multiEntry
  index keys for the sidebar list. Hidden tags in localStorage `pulsecal:hidden-tags` (`__untagged__` = no tags).
  Round-trip of the description format was tested in the browser (plain, HTML from Google, `Tags:`, not-last-line).
- Gotcha seen while testing: Vite HMR can get stuck on a half-written module after several quick writes
  (`does not provide an export named …`). `touch` the file and reload.
- Not done yet: rename/delete a tag globally, custom tag colors.

## 0e. v0.6.0: editor popover at the cursor
- `SheetFrame.tsx` wraps QuickCard/EventSheet: with an `anchor` it renders a floating window placed by
  `useAnchoredPlacement` (`place()` = right of cursor, flip left, clamp vertically; measured with offset*).
  App records the last mouse `pointerdown` (capture) and passes it as anchor when `isDesktop` and recent.

## 0f. v0.7.0: scrolling through dates + „dziś”
- App keeps `mapStart` (map window, 42 days) separate from `focus`. `navigate(day)` = every explicit jump
  (focus + window around it + scroll token). `onEdge` shifts the window by 14 days; `onVisibleDay` makes
  `focus` follow the first visible day (label, mini calendar, arrows start from there) without re-scrolling.
- CalendarMap: the scroll check is synchronous arithmetic (no rAF — a hidden browser pane doesn't run rAF
  or deliver scroll events, which made testing misleading). After a window shift the same day is put back
  at the same offset (absolute, `keep` ref) — a relative "-14 columns" double-compensated in Chrome because
  scroll-snap re-snaps after DOM changes. Initial/navigation scroll runs in a layout effect.
- Wheel: native non-passive listener on the map (headers/all-day → horizontal; weekSel → `onStep` at edges,
  one gesture = one step via a lock that extends while inertia events keep coming). MonthView: React onWheel
  + vertical swipe (capture phase, so chip drag handlers don't swallow it) → `onStep`.
- Testing tip: in the hidden pane, dispatch `new Event('scroll')` / `WheelEvent` manually.

## 0g. v0.8.0: search + quick add (HANDOFF step 7 done)
- `SearchSheet.tsx` (SheetFrame variant "palette"): `searchEvents()` (now also matches tags) or the next 8
  upcoming events; first row "Utwórz …" from `parseQuickEntry()` (`quickParse.ts`). Default Enter: create if
  the text had a date/time (`hasWhen`) or there are no results, otherwise open the first result.
- App: dock pill = search, separate "+" = blank entry; "/" opens search; `createFromSearch` saves directly,
  jumps to the day and toasts (warns if a tag filter hides it).
- Parser checked in the browser on 12 phrases (see CHANGELOG 0.8.0 examples). Known choices: an ambiguous
  `#prefix` becomes a new tag; a past "d.m" date without a year goes to next year; "nie" is not Sunday.
- Remaining HANDOFF steps: 5 (touch drag polish on iPhone), 6 (swipe-down to close sheets, duration chips,
  origin badge), 8 (dark mode, more shortcuts), 9 (README about re-login / backend option).

## 1. Original state of `src/` (before this session) (the code you see)
Unchanged MVP from Cursor. It builds, and these work: the map view (21 days horizontally), the month view,
adding/editing/deleting in the bottom sheet, IndexedDB, the PWA, and a basic sync with Google.

## 2. Bugs found in the MVP (why sync was rewritten)
1. **Polling overwrites local edits.** `pullGoogleRange` writes Google's version over an unsent local change,
   and a failed PATCH loses the change.
2. **No pagination** (`maxResults=250` without `pageToken`).
3. **Events deleted in Google stay local forever** (`showDeleted=false` and no diff).
4. **Color resets after the first sync.** `toGEvent` doesn't send `colorId`, so the event comes back as "sky".
5. **Token in `sessionStorage`**, which is lost when the iOS PWA restarts.
6. **Polling after the token expires calls `connectGoogle()` → popup without a user gesture**, which Safari blocks.
   Also, `connectGoogle` does `await loadGis()` before `requestAccessToken`, so the user gesture is lost.
7. **Sample events (seed) would be pushed to the real Google Calendar** on the first connection.
8. `deleteOnGoogle` doesn't check `res.ok`, and 404/410 should count as success.
9. No sync mutex (the interval and "Sync now" can run in parallel).
10. Duplicates are possible when a POST succeeds but the response is lost.

## 3. Ready (WIP), in `handoff/wip/src/`, NOT yet copied into `src/`
These files are rewritten and **pass `tsc` on their own**. They are not wired in because the old
`App.tsx` and components use the removed API (13 TS errors after copying). They have not been run in a browser.

| File | What changed |
|---|---|
| `types.ts` | `CalEvent.pending: 0\|1`, `recurring?`, type `SyncState = off\|idle\|syncing\|expired\|offline\|error` |
| `colors.ts` | palette with `gid` (Google colorId), `paletteById/ByValue`, corrected `GOOGLE_COLOR_MAP` |
| `time.ts` | added `addMonths`, `dayDiff`, `dayRange`, `nextQuarter`, `parseLocalInput` (safe, NaN→null), `toDateInput`, `fromIsoDate`, `formatDuration`, `longDateLabel`, constants `MINUTE/HOUR/DAY`. **Removed `weekDays()`** (replaced by `dayRange`) |
| `db.ts` | Dexie **v2** with a `pending` index + an upgrade that removes the 3 seed entries and fills in `pending`. No more seeding. API: `newEventId()`, `saveLocal()`, `removeLocal()`, `eventsInRange()`, `searchEvents()`, `pendingCount()`. **Removed:** `seedIfEmpty`, `upsertEvent`, `softDeleteEvent` |
| `sync/google.ts` | full rewrite, see below |

### New sync engine (`sync/google.ts`), public API
- `getStoredClientId / setStoredClientId`, `getCalendarId`, `switchCalendar(id)` (async: removes events
  from the old calendar and queues its own events to be copied into the new one)
- `preloadGoogle()`: call at startup and after the Client ID changes
- `connectGoogle()`: **call directly from onClick**; prompt `consent` the first time, `""` after that
- `disconnectGoogle()` (revoke + clears state), `isGoogleLinked()`, `hasValidToken()`, `tokenExpiresAt()`
- `syncNow(from, to, {forceFull?})` → `{pulled, pushed, removed, full}`. Mutex, pushes first, then pulls.
  Full window pull (±14 days beyond the view, detects deletions) when the window changes or every 10 minutes;
  in between, it pulls incrementally via `updatedMin` (cheap, so polling every 10–15 seconds is OK).
- `NeedsAuthError`: thrown when there's no token or on 401/insufficient scope → UI state `expired`
- `listCalendars()`: the writable calendars (scope `calendar.calendarlist.readonly` added, **so this requires re-consent**)
- Conflicts: last writer wins (`updatedAt` vs `updated`). Etag is used only to skip events that haven't changed.
- `extendedProperties.private`: `pulseId` (local ID, to merge across devices) and `pulseColor`.

## 4. Next steps (proposed order)
1. **Copy `handoff/wip/src/*` over `src/`** and fix the imports in `App.tsx`/components:
   - `seedIfEmpty` → remove; `upsertEvent` → `saveLocal`; `softDeleteEvent`+`deleteOnGoogle` → `removeLocal` + trigger sync
   - `pushLocalEvent`/`syncBidirectional`/`isGoogleConnected`/`setCalendarId` → `syncNow`/`hasValidToken`/`isGoogleLinked`/`switchCalendar`
   - `weekDays(anchor, n)` → `dayRange(...)`
   - new events: `id: newEventId()`, `pending: 1`
2. **`hooks/useGoogleSync.ts`**: polling (default 30 s, min 10 s), `visibilitychange`, the `online` event,
   a debounced `requestSync()` after a local change, and a `SyncState` state. Skip polling when `!hasValidToken()`
   → `expired`. Never open the popup automatically.
3. **Sync indicator in the topbar**: green = ok, pulsing = syncing, amber = expired (click → `connectGoogle()`
   synchronously), gray = off/offline, red = error. Status messages go to a bouncy **toast** instead of a `title`.
4. **Navigation**: the map view has a wider window (~63 days, hour lines drawn with a CSS `repeating-linear-gradient`
   instead of 24 divs per column), infinite scroll (shift the anchor by 21 days near an edge and correct `scrollLeft`
   in `useLayoutEffect`), ‹ › arrows (scrollBy by 7 days), and the topbar label from the first visible day.
   Month view: ‹ › for the month, the event range must cover the 42-day grid, and count multi-day events on every day.
   Remove `useNow(1000)` from App (re-renders everything every second); give the now line its own timer.
5. **Event drag & drop + resize** in the map view: mouse → drag after 4 px; touch → long press of 280 ms,
   then `touchmove` non-passive with `preventDefault` (iOS), snap to 15 min, move across days by column width,
   a resize handle at the bottom, auto-scroll near edges, optimistic override until liveQuery catches up, and a
   "squish" animation on drop. Use `-webkit-touch-callout:none; user-select:none` on blobs.
6. **Sheets**: `AnimatePresence` (they currently vanish without an exit animation), swipe-down to close
   (`dragControls` started from the grab handle so it doesn't conflict with inputs), an "all day" toggle (`type=date`),
   quick duration chips (15m/30m/45m/1h/2h), keeping the duration when the start changes, and an origin badge
   (Google / local only / waiting to send). Settings: a `listCalendars()` dropdown after connecting.
7. **The "Szukaj w czasie albo dodaj wpis" pill** does nothing yet → a quick sheet: an input that filters
   `searchEvents()` plus the button "Utwórz „…”" with simple parsing ("jutro", "pojutro", "14:30", "30m", "1h").
   This is also a natural foundation for future ADHD features (quick capture).
8. **Animation/CSS polish**: `.event-blob` currently uses `morph` (translate 18 px + rotate 8°), which is too
   wobbly for events. Give events a subtle `border-radius` in px instead of %. Clip timed events that cross
   midnight to the day. Add `@media (prefers-reduced-motion)`, dark mode via variables (`#fffaf2`/`#efe8dc`
   are hardcoded in `.sheet`/`.field`), and desktop keyboard shortcuts (t, n, ←/→, m, Esc).
9. README: describe the hourly re-login limitation and the backend option (OAuth code flow + refresh token)
   if the owner wants polling without interruptions.

## 5. Things to watch out for
- After deploying the new scope, existing users must click "Połącz" again (consent for calendarList).
- iOS standalone PWA: GIS opens the login in an in-app sheet. Test on a real iPhone (HTTPS is required
  outside localhost, e.g. `vite --host` + a tunnel, or deploy to Vercel/Netlify, and add the origin in Google Cloud).
- `updatedMin` + `singleEvents=true`: an event moved outside the window only disappears at the next full pull (≤10 min).
- The Dexie v2 migration permanently removes the 3 example entries (only those without a `googleEventId`).
