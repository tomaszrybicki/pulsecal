# Changelog

Każda wersja to jeden commit `vX.Y.Z: …` (treść commita = wpis z tego pliku) i tag `vX.Y.Z`.
Najnowsze na górze. Opis funkcji aplikacji jest w [FEATURES.md](FEATURES.md).

## [0.63.0] – 2026-12-13: pochwała za długo przekładany wpis

- **Złota pochwała:** zamknięcie albo usunięcie wpisu przeniesionego co najmniej tyle razy, ile wynosi próg
  „prostego kroku” (ustawienia → „przenoszenie”, domyślnie 10), pokazuje osobny, większy dymek złoto-zielony:
  licznik ↷N, który się przekreśla, i „W końcu zrobione!” / „Przestało wisieć!” (przy usunięciu „W końcu z głowy!”).
  Więcej iskierek i dymek wisi dłużej niż zwykły. Liczy się też zamknięcie zadania, którego wpis był tyle razy
  przenoszony (bierzemy najczęściej przenoszony wpis zadania).
- **Nowe osiągnięcia:** 🪨 „Ruszone z miejsca” (wpis przeniesiony co najmniej 10 razy — zamknięty albo usunięty),
  🦋 „Koniec odkładania” (5 takich wpisów) i ukryte 🏆 „Feniks” (wpis przeniesiony 20 razy albo więcej).
  Liczą się od tej wersji, wcześniejsze zamknięcia nie.
- Działa według ustawienia „zachęty”: przy „tylko osiągnięcia” pokazują się same osiągnięcia, przy „nic” nic.

## [0.62.1] – 2026-12-13: porządki przed publikacją

- Przegląd repozytorium pod kątem wycieków przed publikacją: w kodzie i w całej historii (77 commitów, 67 tagów)
  nie ma kluczy, tokenów, Client ID, prywatnego e-maila, adresów IP ani nazw sieci; wszystkie commity i tagi
  mają adres noreply GitHuba. Z instrukcji projektu (CLAUDE.md) zniknęło imię i lokalna ścieżka z nazwą
  użytkownika Windows.

## [0.62.0] – 2026-12-13: tryb skupienia przy „prostym kroku”

- **Pełny ekran zamiast okna edycji:** gdy wpis wraca N-ty raz (podpowiedź „prosty krok”), cały ekran zajmuje
  spokojne okno bez rozpraszaczy: pytanie „Jaki jest pierwszy, mały krok?”, stara nazwa przekreślona, duże pole
  na nową nazwę (stara jest zaznaczona — od razu piszesz), „ile to zajmie?” (5min / 30min / 1h / 2h+) i pole
  „kolejne kroki” — każdy w nowej linii, trafiają do notatki wpisu jako lista. W tle powoli oddycha miękka plama.
- **Blokada na przemyślenie:** przez 5 sekund (ustawienie) nie da się pominąć ani zamknąć — Esc i „pomiń”
  tylko potrząsają oknem, a przycisk pokazuje odliczanie z kółkiem („pomiń za 4 s”). W tym czasie można jedynie
  zapisać zmienioną nazwę, estymatę albo kroki. Potem pojawia się „pomiń” (Esc) i „nie pytaj przy tym wpisie”.
  Enter zapisuje (w polu kroków Ctrl+Enter).
- **Ustawienia → „przenoszenie”:** przełącznik „Podpowiedź „prosty krok” na pełnym ekranie (tryb skupienia)”
  (domyślnie włączony; wyłączony = dawne okno edycji) i „Czas na przemyślenie, zanim da się pominąć (sekundy)”
  (domyślnie 5; 0 = „pomiń” od razu). Oba są w kopii ustawień w Google.

## [0.61.0] – 2026-12-08: licznik przeniesień bije jak serce

- **Często odkładane wpisy pulsują:** w przeglądzie dnia licznik przeniesień (↷N) wpisu przeniesionego więcej
  niż 20 razy jest czerwony i bije jak serce — podwójne „tuk-tuk” z delikatną czerwoną poświatą, żeby taki
  wpis nie dało się przeoczyć. Po najechaniu: „Przeniesiony 23× — ponad 20 razy”.
- **Próg w ustawieniach:** „ustawienia” → „przenoszenie” → „Licznik przeniesień w przeglądzie dnia pulsuje,
  gdy wpis przeniesiono więcej niż (razy)”, domyślnie 20, z podglądem. Ustawienie jest też w kopii ustawień
  w Google. Przy wyłączonych animacjach licznik jest tylko czerwony.

## [0.60.0] – 2026-12-06: ukryte kopie przeniesione z 2000 na 2099 rok

- **Ukryte kopie w Google są teraz na 1–2 stycznia 2099** (zadania, epiki, projekty, grafiki projektów
  i ustawienia), zamiast na 1–2 stycznia 2000. Każdy nowy zapis kopii od razu trafia na nową datę.
- **Przycisk „Przenieś stare kopie z 2000 r. na 2099 r.”** w oknie „Google Calendar” (kropka w prawym górnym
  rogu albo „ustawienia” → „Google Calendar…”): wyszukuje w Google wszystkie stare ukryte wpisy z 2000 roku
  i przenosi je na 2099 rok. Zmienia się tylko data — opis, dane i ID zostają, więc nic nie znika i nic się
  nie dubluje. W trakcie widać postęp („Przenoszę… 37 / 120”), na końcu podsumowanie. Wymaga połączenia
  z Google; można go kliknąć ponownie (np. gdy coś się nie przeniosło albo inne urządzenie ze starą wersją
  zapisało kopię w 2000 r.).
- Odczyt kopii nie zależy od daty, więc wpisy z 2000 i 2099 roku działają tak samo, także w trakcie przenoszenia.

## [0.59.0] – 2026-12-05: przeciąganie wpisu z przeglądu dnia na kalendarz

- **Przeciągnij wpis z przeglądu dnia na dowolny dzień:** chwyć wiersz (myszą: wciśnij i przesuń; palcem:
  przytrzymaj chwilę) i przeciągnij. Przegląd dnia na ten czas znika, więc widać cały kalendarz; dzień pod
  kursorem się podświetla, a przy kursorze widać, dokąd trafi wpis („cz, 10 grudnia, 15:30”). Po puszczeniu
  wpis jest w nowym dniu (godzina zostaje, wpis całodniowy zachowuje swoją długość), przegląd dnia wraca,
  a w powiadomieniu jest „Cofnij”. Puszczenie obok kalendarza albo Esc nic nie zmienia.
- **Także na mały kalendarz w panelu bocznym:** można upuścić wpis na dowolny dzień w małym kalendarzu, np. na
  początek następnego miesiąca. To samo działa przy przeciąganiu zadań i epików na kalendarz.
- Kliknięcie wiersza dalej otwiera edycję wpisu.

## [0.58.0] – 2026-12-05: szybkie przypisywanie epików i tagów w przeglądzie dnia

- **„⚡ przypisz” w przeglądzie dnia** (obok pola „Grupuj…”, w nawiasie liczba wpisów do uzupełnienia):
  tryb, w którym po kolei przechodzisz przez wpisy tego dnia bez epiku albo bez tagu. Na górze nazwa wpisu
  jako zwykłe pole tekstowe (kliknij i pisz, Enter zapisuje — bez otwierania edycji), z lewej epiki,
  z prawej tagi. Kliknięcie zapisuje od razu; ponowne kliknięcie zdejmuje. Ostatnio używane epiki i tagi
  są na początku, a pole „szukaj albo nowy…” w każdej kolumnie filtruje listę, a Enter wybiera albo tworzy
  nowy epik / tag.
- **Od razu następny:** gdy wpis ma już epik i tag, po ułamku sekundy pokazuje się następny (przełącznik
  „od razu następny, gdy wpis ma epik i tag”, domyślnie włączony). „dalej ›” i „‹” przechodzą ręcznie,
  pasek u góry pokazuje postęp, a na końcu „✓ Przejrzane”.
- **„tylko wpisy bez tagu lub bez epiku”** (domyślnie zaznaczone): po odznaczeniu przechodzisz przez wszystkie
  wpisy dnia, np. żeby coś poprawić.
- **Klawiatura:** 1–9 wybiera epik, Shift+1–9 tag (numery widać na przyciskach), Enter / → dalej, ← wstecz,
  Esc kończy przypisywanie (przegląd dnia zostaje otwarty). Ustawienia przełączników zapamiętują się.

## [0.57.0] – 2026-12-05: cały dzień na następny dzień

- **„> cały dzień” w przeglądzie dnia:** dyskretny przycisk w nagłówku, obok „> wszystkie low priority”,
  przenosi na następny dzień wszystkie wpisy z tego dnia (godziny zostają). Wpisy kilkudniowe, które zaczęły
  się wcześniej, zostają na miejscu. W powiadomieniu jest „Cofnij”, które przywraca wszystkie naraz.
  Po najechaniu przycisk pokazuje, ile wpisów przeniesie.

## [0.56.1] – 2026-12-02: licznik deadline'u od dnia wpisu

- **Licznik dni do deadline'u liczy się od dnia, na który wpis jest zaplanowany**, a nie od dzisiaj. Wpis
  na piątek z deadline'em w niedzielę pokazuje „2d”; po przeniesieniu na sobotę „1d”. Wpis zaplanowany po
  deadlinie dostaje minus (np. „−2d”) i ciemnoczerwoną, lekko pulsującą plakietkę, więc od razu widać, że
  wypada za późno. W dniu deadline'u jest „0d” (zamiast „dziś”). Tak samo w podglądzie w pełnej edycji
  (zmiana daty startu od razu zmienia liczbę).

## [0.56.0] – 2026-12-02: proca na „>>” w przeglądzie dnia

- **Proca na „>>”:** w przeglądzie dnia przytrzymaj „>>” przy wpisie (albo od razu pociągnij kursor w górę)
  i ciągnij jak gumę od procy. Od przycisku do kursora naciąga się guma z kolorową „kieszenią”, a na półokręgu
  sprężyście, po kolei wyskakują przeniesienia: za 2, 3, 4, 5, 6, 7 dni i za 2 tygodnie. Nad każdym dyskretnie
  widać dzień tygodnia (np. „wtorek”). Kierunek pociągnięcia wybiera opcję (powiększa się, a na dole widać
  „za 4 dni → niedziela, 6 gru”); puszczenie „wystrzeliwuje” wpis na ten dzień, z „Cofnij” w powiadomieniu.
  Puszczenie blisko przycisku albo Esc nic nie zmienia (i nie zamyka przeglądu dnia). Zwykłe kliknięcie „>>”
  dalej przenosi o tydzień. Działa też palcem (przytrzymaj i ciągnij).
- **Notatki do samouczka:** nowy plik TUTORIAL-NOTES.md zbiera ukryte gesty i skróty, które warto pokazać
  w przyszłym samouczku (proca i kilkanaście wcześniejszych). Każda nowa taka funkcja dostanie tam wpis.

## [0.55.1] – 2026-12-02: większy przycisk przeglądu dnia

- **Większy przycisk „•••” przeglądu dnia** w widoku miesiąca: 42×26 px zamiast 30×20 (na telefonie 34×22),
  wyraźniejsze kropki i tło, po najechaniu ciemniejszy, a przy kliknięciu lekko się wciska. Pole kliknięcia
  sięga też trochę dalej w stronę krawędzi komórki, więc łatwiej w nie trafić.

## [0.55.0] – 2026-12-02: deadline na wpisach i godziny jak w Google

- **Deadline:** w pełnej edycji wpisu jest nowe pole „Deadline” („+ ustaw deadline”, data z kalendarzyka,
  „×” usuwa). Na wpisie w kalendarzu (mapa, miesiąc, przegląd dnia, także wpisy całodniowe) pojawia się wtedy
  mała plakietka z liczbą dni do deadline'u: „12d”, „2d”, „dziś”, a po terminie z minusem („−1d”, lekko
  pulsuje). Powyżej 7 dni jest niebieska, im bliżej terminu, tym bardziej czerwona.
- **Ustawienia → „deadline”:** od ilu dni plakietka jest niebieska (domyślnie 7), z podglądem skali kolorów.
  Ustawienie jest w kopii ustawień w Google, a deadline wpisu synchronizuje się z Google (ukryte dane wpisu).
- **Pole godziny jak w Google:** zawsze 24 h, bez AM/PM (niezależnie od języka przeglądarki). Kliknięcie
  otwiera listę co 15 minut przewiniętą do wybranej godziny; przy godzinie końca lista zaczyna się od startu
  i pokazuje długość, np. „16:00 (30 min)”, „16:30 (1 godz.)”. Godzinę można też wpisać: „9”, „930”, „9:30”,
  „21”, a potem Enter. Tak samo w ustawieniach (godziny produktywności). Na iPhonie zostaje systemowe kółko.

## [0.54.1] – 2026-12-02: przegląd dnia wraca po podpowiedzi przy przenoszeniu

- **Poprawka:** gdy w przeglądzie dnia przeniesiesz wpis po raz N-ty („>”, „>>”) i otworzy się okno
  z podpowiedzią „Zacznij od prostego kroku”, przegląd dnia nie zamyka się już na stałe. Chowa się na czas
  edycji, a po zamknięciu okna (zapis, kliknięcie obok albo Esc) wracasz do tego samego dnia i możesz dalej
  porządkować wpisy.

## [0.54.0] – 2026-11-26: własna grafika projektu i zmiana rozmiaru

- **Własna grafika projektu:** w przełączniku grafiki jest nowa opcja „🖼️ własna…”, która otwiera wybór pliku
  (zdjęcie, rysunek, PNG z przezroczystym tłem; na iPhonie także z galerii). Tak samo przy tworzeniu nowego
  projektu. „zmień plik…” wgrywa inną grafikę, a przełącznik pozwala wrócić do auta albo człowieka
  i z powrotem do własnej.
- **Postęp na własnej grafice:** grafika jest szara i przygaszona, a postęp projektu odsłania ją w kolorze od
  dołu (sprężyście, tak jak auto i człowiek). Tak samo w podglądzie po zamknięciu zadania.
- **Zmiana rozmiaru grafiki:** okrągły uchwyt w prawym dolnym rogu grafiki (widać go po najechaniu na płótno,
  na telefonie zawsze). Przeciągnij, żeby powiększyć albo zmniejszyć grafikę wokół jej środka; strzałki
  zostają w tych samych miejscach grafiki. Działa też dla auta i człowieka. Przycisk z procentem (np. „137% ↺”)
  przywraca domyślny rozmiar; strzałkami na klawiaturze zmienisz rozmiar o 5%.
- Grafika zmniejsza się przy wgraniu (najdłuższy bok do 640 px, WebP), żeby szybko się wczytywała i zmieściła
  w kopii w Google: ma tam własny ukryty wpis, więc przeciąganie kart nie wysyła jej od nowa. Gdyby Google jej
  nie przyjął, zostaje na tym urządzeniu i pojawi się jedno ostrzeżenie.

## [0.53.0] – 2026-11-26: projekty z grafiką i podgląd postępu

- **Nowy widok „projekty”** (odnośnik w panelu bocznym): projekt to grafika z opisem, a wokół niej leżą epiki.
  Na start są dwa projekty: „Auto” (symboliczny samochód) i „Ja” (symboliczny człowiek); kolejne dodasz
  przyciskiem „+ projekt”, wybierając grafikę (auto albo człowiek).
- **Epiki obok grafiki:** pole „+ połóż epik” kładzie na płótnie dowolny epik (albo od razu tworzy nowy, np.
  „Zmień opony”). Karty epików przeciągasz swobodnie myszą albo palcem; każda pokazuje swój postęp,
  a kliknięcie otwiera epik.
- **Łamane strzałki:** przycisk ↗ na karcie dodaje minimalistyczną strzałkę z samych odcinków poziomych
  i pionowych do najbliższego miejsca grafiki (koło, szyba, maska, głowa, ręka…). Koniec strzałki przeciągniesz
  dokładnie tam, gdzie chcesz. Ponowne ↗ usuwa strzałkę, × zdejmuje epik z projektu (epik zostaje).
- **Postęp całego projektu:** suma zrobionych zadań ze wszystkich jego epików (pod-epik leżący obok swojego
  epiku liczy się raz). Grafika wypełnia się kolorem od dołu, od koralowego przez żółty do zielonego, a przy
  100% podskakuje i pojawia się „🏁 projekt ukończony!”.
- **Podgląd projektu po zamknięciu zadania:** gdy oznaczysz jako zrobione zadanie (albo usuniesz wpis) z epiku,
  który leży w projekcie, z boku na ok. 5 sekund wysuwa się podgląd projektu. Grafika dopełnia się w nim do
  nowego postępu i pojawia się „+1”. Podgląd staje po przeciwnej stronie niż otwarty przegląd dnia, więc go
  nie zasłania; najechanie myszą go zatrzymuje, kliknięcie otwiera projekt.
- Projekty mają kopię w Google tak jak zadania (ukryte wpisy 2 stycznia 2000), więc są też na innych urządzeniach.

## [0.52.0] – 2026-11-25: nowa ikona w kolorach kalendarza

- **Nowa ikona aplikacji:** zamiast pomarańczowej plamy na beżowym tle, która przypominała logo sklepu, a nie
  kalendarz, jest teraz biały kafelek z niebieską kartką kalendarza (z kółkami u góry) i czterema „blobami”
  w kolorach jak w Google: czerwonym, żółtym, zielonym i niebieskim. Łatwo ją wypatrzyć kątem oka na pasku
  zadań, w kartach przeglądarki i na ekranie telefonu.
- Osobna wersja „maskable” (Android i Windows przycinają ją do koła albo zaokrąglonego kwadratu, rysunek
  się mieści).
- Zainstalowana aplikacja może pokazywać starą ikonę, dopóki system jej nie odświeży. Na iPhonie trzeba ją
  usunąć z ekranu początkowego i dodać ponownie („Udostępnij → Do ekranu początkowego”).

## [0.51.0] – 2026-11-23: podpowiedź przy przenoszeniu co N razy, wyłączana dla wpisu

- **Podpowiedź „prosty krok” co N przeniesień, licząc od ostatniej:** po oknie wpis można znowu przenieść
  N razy (ustawienie „przenoszenie”, domyślnie 10), zanim pojawi się ono ponownie, i tak dalej. Wpis pamięta,
  przy którym przeniesieniu było ostatnie okno, więc zmiana ustawienia albo przeniesienia na innym urządzeniu
  nie powodują już okna za wcześnie ani nie sprawiają, że się nie pokaże.
- **Wyłączanie podpowiedzi dla jednego wpisu:** w oknie podpowiedzi jest dyskretny odnośnik „nie pytaj przy tym
  wpisie”, a w edycji i szybkiej karcie, przy liczniku „↷ przeniesiony N×”, przełącznik „wyłącz podpowiedź” /
  „🔕 bez podpowiedzi” (kliknięcie włącza z powrotem). Licznik dalej liczy. Ustawienie wpisu synchronizuje się
  z Google.
- **Poprawka:** przeniesienie zrobione w Pulsecal na innym urządzeniu (np. na telefonie) nie jest już liczone
  drugi raz po pobraniu z Google.
- **Poprawka:** okno wpisu otwarte z menu („Edytuj”) po podpowiedzi nie pokazuje jej znowu.

## [0.50.0] – 2026-11-23: pierwszeństwo grupy w przeglądzie dnia

- **Pierwszeństwo grupy („focus”) w przeglądzie dnia:** nowy mały przycisk ◎ w nagłówku grupy (obok „>”).
  Po kliknięciu (◉) wpis, który pasuje do kilku grup, trafia właśnie do tej, bez względu na kolejność grup —
  np. wpis 5 min z tagiem „low priority” pójdzie do grupy „low priority”, choć „na szybko” jest wyżej.
  Pierwszeństwo może mieć jedna grupa naraz (kliknięcie innej je przenosi, ponowne kliknięcie wyłącza);
  grupa z pierwszeństwem ma mocniejszy obrys, a ◉ widać zawsze. Zapamiętuje się razem z resztą ustawień grup.

## [0.49.0] – 2026-11-23: stały serwer na komputerze

- **Stały serwer na komputerze:** Pulsecal uruchamia się sam po zalogowaniu do Windows, w tle i bez okna,
  pod adresem `http://localhost:5173` (też w sieci lokalnej), w wersji produkcyjnej z trybem offline.
- **Sam się aktualizuje:** co 10 s sprawdza, czy w repozytorium jest nowy commit; jeśli tak, buduje go w tle
  i podmienia (otwarta aplikacja zaktualizuje się sama). Serwuje zawsze ostatni commit, nigdy niezapisane
  zmiany w plikach. Nieudane budowanie zostawia poprzednią wersję.
- Polecenia: `npm run serve:status`, `serve:rebuild`, `serve:restart`, `serve:stop`, `serve:install`,
  `serve:uninstall`; log w `.serve/server.log`.
- `npm run dev` działa teraz na porcie 5174 (5173 zajmuje stały serwer).

## [0.48.1] – 2026-11-19: README na GitHub

- **README na GitHub:** nowy opis projektu po polsku: czym jest Pulsecal, najważniejsze funkcje, schemat
  działania (lokalna baza → Google Calendar), uruchomienie, krok po kroku podłączenie Google Calendar
  (własny OAuth Client ID), instalacja na iPhonie, prywatność, ograniczenia i struktura projektu.
- Repozytorium jest publiczne na GitHubie: https://github.com/tomaszrybicki/pulsecal (bez licencji —
  wszystkie prawa zastrzeżone). W historii commitów zamiast prywatnego e-maila jest adres noreply GitHuba.

## [0.48.0] – 2026-11-18: zachęty i mini-osiągnięcia

- **Zachęty:** po zamknięciu zadania albo epiku (status „zrobione”, z listy, tablicy albo okna zadania) i po
  usunięciu wpisu, zadania albo epiku u góry ekranu na chwilę wyskakuje sprężysty dymek z iskierkami:
  „Świetna robota!”, „Odhaczone!”, „Porządek!”… Kilka pod rząd (do 2 minut przerwy) to „Dwa z rzędu!”,
  „On fire! 🔥 ×3”, „Nie do zatrzymania!”, „Tryb turbo! ⚡”. Zamknięty epik to „Epik zamknięty! 🏔️”.
  Dymek nie łapie kliknięć i znika po ok. 1,7 s, więc nie przeszkadza w klikaniu dalej.
- **Mini-osiągnięcia (15):** m.in. „Pierwszy krok”, „Rozgrzewka” (5 jednego dnia), „On fire” (3 pod rząd),
  „Domykacz” (10 zadań), „Epicko!” (zamknięty epik), „Porządki” (10 usuniętych), „Tydzień w rytmie” (7 dni
  pod rząd), „Setka”, plus 2 ukryte. Nowe osiągnięcie pokazuje się pod dymkiem.
- **Ustawienia → „zachęty”:** „wszystko” / „tylko osiągnięcia” / „nic”, a pod przyciskiem „🏆 osiągnięcia”
  rozwijana lista: zdobyte z datą, reszta z paskiem postępu, ukryte jako „???”. Liczy się na tym urządzeniu.

## [0.47.0] – 2026-11-17: przegląd dnia: klikanie seriami, „!” przy ważnych, gęściej

- **Klikanie seriami w przeglądzie dnia:** po „>”, „>>” albo „×” nic nad klikniętym wpisem się nie przesuwa, a
  następny wpis staje dokładnie pod kursorem (też gdy znika cała grupa). Można klikać dalej bez ruszania myszką.
  Okno nie zmniejsza się już po każdym kliknięciu (puste miejsce zostaje na dole do zamknięcia), a wpis znika z
  listy od razu, więc szybkie drugie kliknięcie nie trafi drugi raz w ten sam wpis.
- **„!” przy ważnych:** wpisy z tagiem „ważne” albo „pilne” mają w przeglądzie dnia czerwone „!” między godziną a
  nazwą.
- **Gęściej:** niższe wiersze, mniejsze nagłówki grup i odstępy między grupami, więc na ekranie mieści się więcej
  wpisów.

## [0.46.0] – 2026-11-17: szybsze „szybkie”, tryb „minimalne”

- **„Szybkie” jeszcze szybsze:** animacje ok. 2,4× szybsze niż „pełne” (wcześniej 1,7×), nadal sprężyste.
- **Nowy tryb „minimalne”** (ustawienia → animacje): przegląd dnia („•••”, „+N więcej”) otwiera się i zamyka
  natychmiast, a wszystkie pozostałe animacje zostają jak w „szybkich”.

## [0.45.0] – 2026-11-17: grupa epiku obejmuje pod-epiki

- **Grupa epiku obejmuje pod-epiki:** w przeglądzie dnia grupa np. „Zdrowie” zbiera też wpisy z epików w nim
  zawartych („Zdrowie › internista” itd., na każdym poziomie). Jeśli pod-epik ma własną grupę wyżej na liście,
  jego wpisy zostają w niej.
- W „Grupuj…” pod-epiki są pokazane ze ścieżką („Zdrowie › internista”), a wpisanie „zdrowie” znajduje oba.

## [0.44.0] – 2026-11-17: kolor każdej grupy w przeglądzie dnia

- **Kolor każdej grupy w przeglądzie dnia:** kółko obok uchwytu ⠿ otwiera rząd kolorów pod nagłówkiem grupy.
  Wybierz kolor z palety albo „auto” (kolor tagu / epiku, zielony dla „na szybko”). Kolor ma też „pozostałe”.
  Kolory zapamiętują się na stałe razem z resztą ustawień grup.

## [0.43.0] – 2026-11-17: szybsze otwieranie, ustawienie animacji

- **Szybciej po kliknięciu:** otwarcie wpisu albo przeglądu dnia nie przelicza już całego miesiąca, mapy i panelu
  bocznego — okno pojawia się ok. 4–5× szybciej niż wcześniej.
- **Ustawienie „animacje”** (ustawienia, tylko to urządzenie):
  - „pełne”: sprężyste jak dotąd;
  - „szybkie” (domyślne): te same sprężyny ok. 1,7× szybciej, a treść przeglądu dnia jest od razu, bez czekania;
  - „wyłączone”: wszystko pojawia się natychmiast, bez żadnych animacji.

## [0.42.0] – 2026-11-17: grupy w przeglądzie dnia

- **Grupy w przeglądzie dnia:** na dole rozsuniętego dnia jest pole „Grupuj…”. Wybierz albo wpisz dowolny tag
  lub epik, a jego wpisy trafią do osobnej bańki w jego kolorze, tak jak „na szybko” (5 min). Wpis trafia do
  pierwszej pasującej grupy od góry; reszta jest w „pozostałe”.
- **Przesuwanie grup:** chwyć grupę za ⠿ i przeciągnij wyżej albo niżej (także „na szybko” i „pozostałe”).
- **Akcje grupy:** klik w nazwę zwija/rozwija, „>” przenosi całą grupę na następny dzień, „×” usuwa grupę
  (wpisy zostają). Grupy bez wpisów danego dnia są schowane; usuniesz je też w „Grupuj…” („twoje grupy”).
- **Na stałe:** grupy, ich kolejność i zwinięcie są zapamiętane (także w kopii ustawień w Google).

## [0.41.0] – 2026-11-17: bańka „na szybko”, przygaszone low priority

- **„Na szybko” w przeglądzie dnia:** wpisy z estymatą 5 min są na samej górze rozsuniętego dnia, w osobnej
  zielonkawej bańce. Reszta pod nią, po kolei w czasie.
- **Low priority mniej przytłacza:** wpisy z tagiem „low priority” są przygaszone i szarawe w miesiącu, w mapie
  i w przeglądzie dnia (po najechaniu wracają do pełnego koloru). Nagłówek dnia liczy je osobno, np.
  „1 wpis + 10 low priority”.

## [0.40.0] – 2026-11-17: przegląd dnia rozsuwa się z komórki

- **Przegląd dnia rozsuwa się z komórki dnia:** „•••” albo „+N więcej” w miesiącu nie otwiera już osobnego okienka.
  Sama komórka dnia sprężyście rozsuwa się nad kalendarzem, a po zamknięciu (×, Esc, klik obok) zsuwa się z powrotem
  do swojego miejsca.
- **Szerzej i niżej:** rozsunięty dzień zajmuje prawie całą szerokość siatki, a każdy wpis to jedna linia (kropka,
  godzina, nazwa z estymatą, epik, tagi, ↷). Przyciski „P”, „>”, „>>” i „×” pokazują się po najechaniu na wiersz.
- **Kolejność:** wpisy z godziną po kolei w czasie, potem całodniowe.

## [0.39.0] – 2026-11-16: przeciąganie banera epiku między dniami

- **Baner epiku da się przeciągać między dniami:** chwyć go myszą i przesuń (na telefonie przytrzymaj) i upuść na
  inny dzień w miesiącu albo w mapie. Jest „Cofnij” w powiadomieniu. Zwykłe kliknięcie dalej otwiera szczegóły
  epiku, a podczas przeciągania oryginał jest przygaszony.

## [0.38.0] – 2026-11-16: epik na kalendarzu z paskiem zadań

- **„dziś” z widoku zadań** przenosi do kalendarza (ostatniego widoku: mapa, miesiąc albo 2 tyg.).
- **Epik na kalendarzu:** przeciągnij przypięty epik z panelu bocznego na dzień w kalendarzu (mysz: chwyć
  i przesuń, telefon: przytrzymaj).
  - Epik pojawia się tego dnia jako specjalny wpis całodniowy na dwa wiersze: u góry nazwa epiku, pod nią
    przesuwający się pasek z nazwami jego zadań, jak pasek wiadomości w telewizji. Niezrobione są pierwsze,
    zrobione mają ✓.
  - Po najechaniu myszą pasek się zatrzymuje, a kliknięcie otwiera szczegóły epiku.
  - Działa w miesiącu (dwa pasy na górze dnia) i w mapie (na górze pasma całodniowego).
- **Szczegóły epiku: „na kalendarzu”** — dzień do zmiany, „×” zdejmuje epik z kalendarza, „+ pokaż” stawia go
  na dziś.
- Dzień epiku jest w kopii zadań w Google.

## [0.37.1] – 2026-11-16: dane testowe tylko w podglądzie Claude

- **Bez przycisku „dane testowe”** w ustawieniach. Dane testowe są teraz zawsze dodawane w przeglądarce podglądu Claude
  (wbudowanej w IDE), sama ich tam pilnuje przy każdym uruchomieniu. W twojej przeglądarce i w zbudowanej
  aplikacji ich nie ma.

## [0.37.0] – 2026-11-16: zwarte tagi, usuwanie tagu, kółko w mapie

- **Bez przycisku „nowy wpis”** w panelu bocznym. Nowy wpis dodasz przyciskiem „+” na dole, kliknięciem w kalendarz
  albo przez szukanie.
- **Zwarta lista tagów:** niższe wiersze i mniejsza czcionka. Przyciski (kolor, „koloruj”, „tylko”, usuń) pokazują
  się dopiero po najechaniu, jako nakładka z prawej, więc nazwy tagów mają całą szerokość. Włączone „koloruj”
  widać jako mały kwadracik w kolorze tagu.
- **Usuwanie tagu:** „×” przy tagu (po najechaniu) usuwa go ze wszystkich wpisów. Znika też jego filtr, kolor,
  „koloruj” i reguły, które go dodają. Z „Cofnij”. Domyślne tagi („ważne”, „low priority”) zostają.
- **Poprawka przewijania dat kółkiem w mapie:** nad paskiem dnia z wieloma wpisami całodniowymi kółko przewijało
  tylko ten pasek i na jego górze / dole „utykało”. Teraz, gdy pasek dnia nie ma już dokąd się przewinąć, kółko
  przewija daty.
- **Zakres tygodni w mapie:** cofając kółkiem przed początek zakresu, lądujesz na końcu poprzedniego zakresu, a nie
  na jego początku.

## [0.36.0] – 2026-11-16: przeciąganie zadania na kalendarz, estymata pod tytułem

- **„+ zaplanuj” tuż za nazwą zadania:** na liście zadań i w zawartości epiku. Ikonki opisu i komentarzy są dalej.
- **Przytrzymaj „zaplanuj”, żeby przeciągnąć zadanie na kalendarz:**
  - widok przełącza się na kalendarz, a pod kursorem płynie karta zadania z podpowiedzią, gdzie wyląduje;
  - dzień pod kursorem jest podświetlony;
  - upuszczenie na dzień w miesiącu albo w paśmie całodniowym tworzy wpis całodniowy, a na godzinę w mapie —
    wpis o tej godzinie (co 15 min);
  - potem otwiera się okienko wpisu z nazwą zadania do uzupełnienia szczegółów;
  - Esc albo upuszczenie poza kalendarzem anuluje;
  - zwykłe kliknięcie działa jak wcześniej.
- **Estymata tuż pod tytułem** w szybkiej karcie i w pełnej edycji.
- **Estymata „?” (nie wiem):** pozwala zapisać wpis przy włączonym „Wymagaj estymaty”, ale nic się nie zapisuje
  ani nie wyświetla.

## [0.35.0] – 2026-11-16: P od teraz, zaplanuj przy zadaniach

- **„P” nigdy w przeszłość:** kliknięcie „P” na wpisie z przeszłości (np. wczorajszym albo dzisiejszym, który już
  minął) szuka najbliższego wolnego terminu od teraz: dziś po obecnej godzinie, a gdy nie ma miejsca — w kolejnych
  dniach. Wcześniej wpis mógł trafić na wolną godzinę w swoim dawnym dniu.
- **„+ zaplanuj” przy każdym zadaniu bez terminu:** na liście zadań i w zawartości epiku. Otwiera nowy wpis
  z nazwą zadania, w jego epiku, powiązany z zadaniem. Zadania z terminem pokazują zamiast tego datę ◷.

## [0.34.0] – 2026-11-16: mapa w stylu Google Calendar, wczoraj i dziś

- **Mapa przebudowana w stylu Google Calendar:**
  - płaska siatka z ciągłymi liniami między dniami: przez nagłówek, pasmo całodniowe i godziny;
  - zaokrąglone kolumny zniknęły;
  - nagłówki i pasmo całodniowe mają pełne tło, więc nic spod nich nie prześwituje przy przewijaniu;
  - nagłówek dnia: dzień tygodnia nad numerem, a dzisiejszy numer w kolorowym kółku;
  - wpisy całodniowe jako zwarte paski;
  - strzałka na dole pasma całodniowego zwija je i rozwija, a uchwyt pod nią dalej zmienia podział.
- **Wczoraj i dziś:** mapa otwiera się z wczorajszym dniem obok dzisiejszego. Minione dni są lekko przygaszone
  (także ich wpisy), a dzisiejsza kolumna lekko podświetlona.

## [0.33.0] – 2026-11-16: estymata czasowa wpisów

- **Estymata czasowa wpisu:** szybkie przyciski 5min / 30min / 1h / 2h+ (bez opisu) w szybkiej karcie, w menu pod
  prawym przyciskiem i w pełnej edycji. Ponowne kliknięcie wybranej usuwa estymatę.
- **Widać ją w nawiasie za tytułem**, np. „Dentysta (30min)”: w mapie, w miesiącu i w przeglądzie dnia.
- **Epik: „zostało ~3h 35min”** — suma estymat wpisów niezrobionych zadań (z pod-epikami):
  - w nagłówku grupy epiku na liście zadań;
  - w szczegółach epiku;
  - przy przypiętym epiku w panelu bocznym („2/9 · ~30min”).

  Przy zadaniu z wpisem estymata jest obok daty (◷ jutro 10:00 · 30min).
- **Ustawienie „Wymagaj estymaty przy dodawaniu wpisu”:** nowego wpisu nie da się zapisać bez wybrania estymaty,
  a przyciski podpowiadają „wybierz estymatę”. Szybkie dodawanie z wyszukiwania otwiera wtedy kartę wpisu, zamiast
  zapisywać od razu.
- Estymata synchronizuje się z Google, a ustawienie jest w kopii ustawień.

## [0.32.0] – 2026-11-16: mapa pół na pół, orbita i krótkie wpisy

- **Mapa pół na pół:** wpisy całodniowe są w paśmie przyklejonym pod nagłówkami dni, domyślnie na połowie wysokości.
  Gdy się nie mieszczą, pasmo przewija się kółkiem. Uchwyt pod napisem „cały dzień” w kolumnie godzin zmienia
  podział (zapamiętany), a dwuklik wraca do pół na pół.
- **Godziny wyśrodkowane na „teraz”:** po otwarciu mapy i po nawigacji obecna godzina jest na środku widocznej
  części godzin.
- **Kropka „teraz” krąży po orbicie:** po małej elipsie, z przodu większa, z tyłu mniejsza, z delikatnym śladem
  orbity. Dalej zmienia kształt jak wcześniej.
- **Krótkie wpisy czytelne:** wpisy krótsze niż ok. pół godziny są jednolinijkowe (nazwa i godzina obok siebie)
  i mają swoją prawdziwą wysokość. Kwadranse jeden po drugim już na siebie nie nachodzą, a między stykającymi się
  wpisami jest mały odstęp.

## [0.31.0] – 2026-11-16: epiki z zadaniami i terminami w kalendarzu

- **Epiki: w środku tylko zadania, a zadanie może mieć termin w kalendarzu.**
  - Dowolny wpis dodany do epiku (pole „Epik”) pojawia się w epiku jako zadanie z datą ◷, ze statusem, priorytetem,
    komentarzami i własnymi polami. Wpisy, które już były w epikach, dostały zadania same.
  - „+ zaplanuj” w szczegółach zadania tworzy wpis z nazwą zadania, w jego epiku, powiązany z zadaniem.
  - Status zadania z wpisem jest automatyczny („zrobione” po zakończeniu wpisu). Po zmianie ręcznej zostaje Twój,
    z opcją „przywróć automatyczny”.
  - Wpis powtarzalny = jedno zadanie dla całej serii (↻).
  - Nazwa i epik zadania i jego wpisu zmieniają się razem.
  - Usunięcie wpisu zostawia zadanie bez terminu, usunięcie zadania zostawia wpis bez epiku, a wyjęcie wpisu
    z epiku usuwa jego zadanie.
  - Postęp epiku liczy się z zadań.
- **„?” w widoku zadań:** krótki opis, jak działają epiki.
- **Etykieta epiku po najechaniu** odjeżdża w lewo (zasłaniając koniec tytułu), więc „P” i „×” jej nie zasłaniają.
- **Ciemny motyw:** grubsza i bardziej kontrastowa obwódka wpisów z godziną w widoku miesiąca.

## [0.30.0] – 2026-11-16: domyślne tagi, low priority, P na następny dzień

- **Domyślne tagi „ważne” i „low priority”:** zawsze są na liście tagów w panelu bocznym i w podpowiedziach,
  nawet bez wpisów. Mają własne kolory: „ważne” koralowy, „low priority” szary (można zmienić jak każdy inny).
- **Przegląd dnia:** „> wszystkie niepilne” zamieniony na „> wszystkie low priority”. Przenosi na następny dzień
  tylko wpisy z tagiem „low priority”, a te są na liście lekko przygaszone.
- **„P” bez wolnego miejsca:** gdy w godzinach produktywności danego dnia nie ma wolnego miejsca, wpis trafia
  na następny dzień (albo dalszy, do 2 tygodni naprzód). Powiadomienie mówi, na kiedy, a „Cofnij” przywraca
  wpis. Liczy się to jako przeniesienie.
- Dane testowe (dev): trzy wpisy z tagiem „low priority”.

## [0.29.0] – 2026-11-16: dane testowe w trybie dev

- **Dane testowe (tylko `npm run dev`):** w „ustawienia” → „dane testowe” są przyciski „Dodaj dane testowe” /
  „Wygeneruj od nowa” i „Usuń dane testowe”. Dodają kilka tygodni wpisów wokół dziś:
  - stand-upy, siłownia co drugi dzień, wizyty, spotkania;
  - wyjazd i konferencja (kilkudniowe), urodziny;
  - wpisy z „P” i z licznikiem przeniesień („Posprzątać piwnicę” ↷9: następne przeniesienie pokaże podpowiedź);
  - dzień z wieloma wpisami;
  - 3 przypięte epiki (jeden „śpi”, jeden prawie gotowy) z zadaniami, pod-epikiem, priorytetami, terminami
    i komentarzami.
- Dane testowe są tylko lokalne (nie idą do Google, dopóki ich nie zmienisz). „Usuń” kasuje wyłącznie je.
  W zbudowanej aplikacji tej sekcji nie ma.

## [0.28.0] – 2026-11-16: P przy każdym przeniesieniu, × w okienkach, klikalny epik

- **„P” przy każdym przeniesieniu:** wpis z „P” przeniesiony na inny dzień zawsze dostaje najbliższą wolną godzinę
  w godzinach produktywności. Dotyczy też przeciągnięcia w mapie na konkretną godzinę i zmiany daty w edycji;
  wcześniej działało tylko w widoku miesiąca i przy „>”/„>>”.
- **Poprawka:** po upuszczeniu wpisu z „P” przez kilka sekund było widać starą godzinę. Teraz nowa pojawia się od razu.
- **„P” w przeglądzie dnia:** przycisk przy każdym wpisie, obok „>” i „>>” (zielony, gdy włączony).
- **× w prawym górnym rogu:** zamyka okienko wpisu po kliknięciu (szybka karta i pełna edycja; zmiany w istniejącym
  wpisie zapisuje jak klik obok), menu pod prawym przyciskiem i przegląd dnia.
- **Etykieta epiku na wpisie** w kalendarzu jest klikalna i otwiera szczegóły epiku.
- **Ustawienia:** opis progu przeniesień mówi wprost, że podpowiedź pojawia się co N przeniesień (10., 20., 30.…).

## [0.27.0] – 2026-11-16: ustawienia, przycisk P, epik bez tarcia

- **„ustawienia” na dole panelu bocznego:**
  - godziny produktywności (domyślnie 9:00–17:00);
  - długość wpisu planowanego przyciskiem „P” (domyślnie 15 min);
  - po ilu przeniesieniach podpowiedzieć pierwszy krok (przeniesione z ustawień Google);
  - „Zawsze pełna edycja po kliknięciu wpisu” (na telefonie bez szybkiej karty i „Więcej”).

  Ustawienia Google są dalej pod przyciskiem „Google Calendar…”.
- **N-te przeniesienie wpisu:** zamiast okienka z krokami jest krótka informacja w powiadomieniu. Od razu otwiera się
  pełna edycja wpisu z kursorem w tytule i podpowiedzią „Zacznij od prostego kroku — wpisz go jako tytuł”.
- **Epik bez tarcia:** pole „Epik” we wpisie to pole tekstowe z listą epików pod spodem. Wpisz nazwę i Enter:
  istniejący epik zostaje wybrany, a nowa nazwa od razu tworzy epik i przypisuje do niego wpis. „×” usuwa
  wpis z epiku.
- **Miesiąc:** wpisy z godziną są wypełnionymi kolorem blokami (jak całodniowe) z delikatną obwódką.
- **Przycisk „P”** (po najechaniu na wpis, a w pełnej edycji jako przełącznik):
  - wstawia wpis w najbliższe wolne miejsce tego dnia w godzinach produktywności; dziś nie wcześniej niż teraz;
  - wpis całodniowy dostaje ustawioną długość, wpis z godziną zachowuje swoją;
  - wpis z „P” przeniesiony na inny dzień w widoku miesiąca albo „>”/„>>” znowu dostaje najbliższą wolną
    godzinę;
  - włączone „P” widać na wpisie jako zieloną plakietkę; ponowne kliknięcie wyłącza (godzina zostaje).

  Synchronizuje się z Google.

## [0.26.0] – 2026-11-16: widok 2 tygodni i widok domyślny

- **Przycisk „2 tyg.”** obok „mapa” i „miesiąc”: siatka dwóch tygodni od tygodnia z wybranym dniem.
  Strzałki przesuwają o dwa tygodnie, „dziś” wraca do bieżącego tygodnia.
- **Widok domyślny:** po najechaniu na przycisk widoku pojawia się gwiazdka „ustaw jako widok domyślny”.
  Aplikacja otwiera się potem w tym widoku (mapa, miesiąc albo 2 tygodnie). Ustawienie jest osobne dla
  każdego urządzenia; na telefonie gwiazdki widać w szufladzie z widokami.

## [0.25.0] – 2026-11-16: odnośniki w panelu bocznym i przypięte epiki

- **Odnośniki na dole panelu bocznego:** „kalendarz” (wraca do ostatniego widoku kalendarza), „zadania i epiki”
  (z liczbą niezrobionych zadań) i „motyw”. Przycisk „zadania” zniknął z górnego paska. Tu będą trafiać
  kolejne funkcje.
- **Przypięte epiki:** pinezka przy epiku w panelu epików (widok zadań) i przycisk „przypnij” w szczegółach
  epiku. Przypięte epiki widać w panelu bocznym jako paski postępu (zrobione zadania / wszystkie, razem
  z pod-epikami). Kliknięcie otwiera szczegóły epiku.
  - Kolor paska zależy od postępu: od koralowego przez żółty do zielonego.
  - Od 80% zrobionych zadań pasek delikatnie pulsuje.
  - Gdy w epiku nic się nie zmieniło od 7 dni, pasek przygasa i unoszą się nad nim „zZz”.
  - Przy ograniczonych animacjach w systemie animacje są wyłączone.
- Przypięcie jest w kopii zadań w Google.

## [0.24.0] – 2026-11-16: komentarze do zadań i epików

- **Komentarze do zadań i epików:** w szczegółach, pod opisem, sekcja „komentarze” jak w Jirze — pole
  „Dodaj komentarz…” (Ctrl+Enter albo „Dodaj”), lista od najnowszego z datą, „edytuj” (z dopiskiem
  „edytowano”) i „usuń” (z potwierdzeniem). Komentarz zapisuje się od razu; wpisany, a niedodany komentarz
  dodaje się przy zamknięciu okna, żeby nie przepadł.
- **Licznik komentarzy** (dymek z liczbą) przy zadaniu na liście i na karcie na tablicy.
- **Szukanie** w zadaniach przeszukuje też komentarze.
- Komentarze są w kopii zadań w Google.

## [0.23.0] – 2026-11-16: zadania jak w Jirze, priorytet i własne pola

- **Zadania w układzie Jiry:** po lewej panel epików z postępem (kliknięcie filtruje), u góry pasek z szukaniem,
  grupowaniem, sortowaniem i „ukryj zrobione”, a w środku do wyboru:
  - **lista:** tabela (typ, klucz, podsumowanie, epik, priorytet, termin, szacunek, status), grupowana po epiku,
    statusie albo priorytecie, ze zmianą statusu prosto z wiersza;
  - **tablica:** kolumny do zrobienia / w toku / zrobione; przeciągnięcie karty zmienia status.
- **Klucze jak w Jirze:** PC-1, PC-2… (istniejące zadania dostały numery same).
- **Nowe pola:** priorytet (od najwyższego do najniższego), termin (po terminie na czerwono), szacunek.
- **Własne pola:** „pola” — tekst, liczba albo lista wyboru (np. „kontekst: dom, praca”), w szczegółach każdego
  zadania.
- **Szczegóły jak zgłoszenie w Jirze:** po lewej nazwa, opis i zawartość epiku, po prawej status i panel pól.
- **Epik z poziomu wpisu:** pole „Epik” jest teraz też w szybkiej karcie, a w każdym miejscu można wybrać
  „+ nowy epik…” i od razu utworzyć epik dla wpisu.

## [0.22.0] – 2026-11-16: zadania i epiki

- **Zadania i epiki:** nowy widok „zadania” (obok „mapa” i „miesiąc”), prosta „jira” do spraw osobistych.
  Epik to większa sprawa; w epiku mogą być zadania, mniejsze epiki i wpisy z kalendarza.
- **Status:** do zrobienia → w toku → zrobione, kliknięciem w pastylkę. Liczniki u góry i „ukryj zrobione”.
- **Postęp epiku:** pasek i „zrobione/wszystkie” (zadania zrobione + wpisy z kalendarza już odbyte, razem
  z pod-epikami).
- **Szczegóły zadania / epiku:** nazwa, rodzaj, status, epik nadrzędny, duże pole opisu. W epiku też jego
  zawartość, wpisy z kalendarza i „+ zaplanuj w kalendarzu”.
- **Wpis w epiku:** pole „Epik” w edycji wpisu i w menu pod prawym przyciskiem; w kalendarzu wpis ma etykietę
  epiku w jego kolorze.
- **Kopia w Google:** każde zadanie i epik to ukryty wpis 2 stycznia 2000, więc wracają na nowym urządzeniu.
  Usuwanie z „Cofnij”.

## [0.21.0] – 2026-11-15: zmiana nazwy tagu, koloruj, kropki z lewej

- **Zmiana nazwy tagu:** kliknięcie nazwy tagu w panelu bocznym otwiera pole edycji (Enter zapisuje, Esc anuluje).
  Nowa nazwa trafia do wszystkich wpisów z tym tagiem, także przeszłych, a także do reguł, filtra, koloru
  i „koloruj”. Nazwa istniejącego tagu scala oba tagi. Z „Cofnij”.
- **„koloruj” przy tagu:** wpisy z takim tagiem są pokazywane w kolorze tagu. To tylko wygląd: własny kolor wpisu
  i kolor w Google zostają, więc po wyłączeniu wszystko wraca.
- **Kropki tagów z lewej:** na wpisach kropki tagów stoją teraz przed tytułem.

## [0.20.2] – 2026-11-15: komunikat odświeżania reguł

- **Odświeżanie reguł bez mylącego komunikatu:** „↻” można używać dowolnie wiele razy, np. po dodaniu nowych reguł.
  Gdy nic nie pasuje, komunikat mówi teraz „Sprawdzono N wpisów od dziś — żadna reguła nie dodała nowego tagu”
  zamiast „Wpisy od dziś mają już tagi z reguł”, które wyglądało jak blokada po pierwszym odświeżeniu.

## [0.20.1] – 2026-11-15: zmiany serii z Google

- **Seria zmieniona w Google pojawia się w Pulsecal:** zmiana „wszystkich wydarzeń” albo „tego i następnych”
  (tytuł, godzina, usunięcie serii) trafia do Pulsecal przy najbliższym odpytaniu. Stare wystąpienia znikają,
  nowe się dodają. Dotąd zmiana godziny serii zostawiała stare kopie, a nowe pojawiały się dopiero przy
  pełnym odświeżeniu.
- **Wystąpienia serii nie odłączają się od niej:** tagi z reguł (także „↻” i „!”) dopisują się do wystąpień
  serii tylko w Pulsecal. Wcześniej wysyłały każde wystąpienie osobno do Google, co odłączało je od serii.

## [0.20.0] – 2026-11-15: odświeżanie tagów, reguła „!” i OK w menu

- **Odświeżenie tagów:** przycisk „↻” obok „reguły” w panelu bocznym przechodzi po wszystkich wpisach od dziś
  w przód i dopisuje tagi z reguł (z „Cofnij”). Przycisk w oknie reguł robi to samo („Zastosuj do wpisów od dziś”).
  Przeszłe wpisy zostają nietknięte.
- **„!” → „ważne” jako zwykła reguła:** dotąd zaszyte w kodzie, teraz jest na liście reguł jako domyślna
  „tytuł zaczyna się od „!” → ważne”. Można ją usunąć; nie wróci sama.
- **Nowy rodzaj reguły:** „tytuł zaczyna się od” (obok „zawiera słowo”).
- **Menu pod prawym przyciskiem:** nowy przycisk „OK”, który zamyka menu.

## [0.19.0] – 2026-11-15: licznik przeniesień i propozycja rozbicia wpisu

- Licznik przeniesień: wpis liczy, ile razy trafił na inny dzień (przeciągnięcie, „>”/„>>”, zmiana daty
  w edycji, przeniesienie w Google; zmiana godziny w tym samym dniu się nie liczy). Widać go jako „↷N”
  w mapie, w widoku miesiąca, w przeglądzie dnia i w edycji wpisu. Synchronizuje się z Google.
- Po każdych N przeniesieniach (ustawienia, domyślnie 10) pojawia się okienko „Przeniesiony N razy” z propozycją
  rozpisania wpisu na mniejsze kroki: dopisanie kroków do notatki albo utworzenie z nich osobnych wpisów
  (tego samego dnia, po 30 min; z „Cofnij”).
- Próg jest w kopii ustawień w Google.

## [0.18.0] – 2026-11-15: kolory tagów

- Edycja koloru tagu: w panelu bocznym po najechaniu na tag pojawia się kółko z jego kolorem — kliknięcie
  otwiera wybór koloru; „↺” wraca do koloru automatycznego. Kolor zmienia się wszędzie (kropki, pigułki, filtr).
- Kolory tagów są w kopii ustawień w Google.

## [0.17.0] – 2026-11-15: klikanie obok okienek, usuwanie w przeglądzie dnia

- Okienka przy kursorze (wpis, menu pod prawym przyciskiem, przegląd dnia) nie blokują już reszty ekranu:
  kliknięcie obok zamyka okienko i od razu działa — otwiera inny wpis, tworzy wpis w slocie, zaczyna
  przeciąganie — bez drugiego kliknięcia. Edycja istniejącego wpisu zapisuje się przy takim zamknięciu.
- Przegląd dnia: większy przycisk „•••” w dniu; przy każdym wpisie przycisk „×” (usuń, z „Cofnij”) i menu
  pod prawym przyciskiem myszy.

## [0.16.0] – 2026-11-15: kopia ustawień w Google Calendar

- Kopia ustawień w Google Calendar: ukryte tagi, reguły tagów, interwał odpytywania, panel boczny i motyw
  zapisują się (kilka sekund po zmianie) w jednym ukrytym wpisie „Pulsecal — ustawienia (nie usuwaj)”
  z 1 stycznia 2000 (prywatny, czas „wolny”, Pulsecal go nie pokazuje). Opis: notka + ustawienia w JSON.
- Na nowym urządzeniu po połączeniu z Google ustawienia odtwarzają się same; jeśli na tym urządzeniu były już
  zmieniane, a w Google jest nowsza kopia — powiadomienie z „Przywróć”.
- Nigdy nie zapisujemy tokenu Google ani Client ID.
- Nie sprawdzone jeszcze na prawdziwym koncie Google.

## [0.15.0] – 2026-11-15: reguły tagów

- Reguły tagów: „słowo albo fraza w tytule lub notatce → tag” (np. „dentysta” → „wizyta”). Edycja w panelu
  bocznym: „tagi → reguły”.
- Dopasowanie całych słów, bez względu na wielkość liter, z polskimi znakami („kot” nie pasuje do „kotlet”).
- Działają przy zapisie w aplikacji, w szybkim dodawaniu i dla wpisów z Google. Tylko dodają tagi; reguła
  zadziała, gdy słowo pojawi się w tytule/notatce, więc ręcznie usunięty tag nie wraca.
- Przycisk „Zastosuj do istniejących wpisów” (z „Cofnij”).

## [0.14.0] – 2026-11-15: wybór daty od poniedziałku

- Wybór daty w pełnej edycji z tygodniem od poniedziałku: własny kalendarzyk zamiast przeglądarkowego
  (który brał pierwszy dzień tygodnia z języka systemu, np. niedzielę w angielskim Chrome). Godzina ma osobne pole.
  Zmiana daty startu przesuwa też koniec (długość wpisu zostaje).
- Na iPhonie/iPadzie zostaje systemowe kółko wyboru daty (nie ma tam siatki tygodnia).

## [0.13.0] – 2026-11-15: tryb ciemny

- Tryb ciemny: przełącznik „motyw: auto / jasny / ciemny” na dole panelu bocznego. Auto = według ustawień
  systemu (zmienia się razem z nim). Wybór zapamiętany na urządzeniu.
- Ciemne wersje tła, okien, pól, dni w widoku miesiąca i powiadomień; wpisy zostają w swoich kolorach.
  Pasek aplikacji na telefonie też ciemnieje, a przy starcie nie miga jasne tło.

## [0.12.0] – 2026-11-15: wierne kolory z Google Calendar

- Kolory z Google Calendar wiernie: wpis z kolorem (także z etykietą koloru w Google) ma dokładnie ten kolor
  co w Google, zamiast najbliższego z 6 kolorów Pulsecal (wcześniej np. grafitowy, winogronowy czy borówkowy
  wyglądały inaczej).
- Wpisy bez własnego koloru mają kolor kalendarza (jak w Google), a nie domyślny niebieski.
- Kolor tekstu na wpisie dobiera się do tła (ciemne kolory Google → jasny tekst).
- Kolor z Google wraca do Google bez zmian (ten sam colorId), także po edycji w Pulsecal.
- W wyborze koloru obecny kolor z Google jest widoczny jako dodatkowe, zaznaczone kółko.
- Już pobrane wpisy zostaną jednorazowo przekolorowane przy najbliższej synchronizacji.
- Nie sprawdzone jeszcze na prawdziwym koncie Google.

## [0.11.0] – 2026-11-15: tagi z wielkimi literami, „!” → ważne

- Tagi mogą mieć wielkie litery („ADHD”, „Praca”) — zostają tak, jak je wpisano. Porównania ignorują wielkość
  liter: „Praca” i „praca” to jeden tag (filtr, kolor, podpowiedzi, „#praca” w szybkim dodawaniu);
  w panelu bocznym widać najczęstszą pisownię.
- Tytuł zaczynający się od „!” (np. „!zapłacić czynsz”) automatycznie dostaje tag „ważne” — przy zapisie
  w aplikacji, w szybkim dodawaniu i dla wpisów z Google. Tylko gdy „!” jest nowy, więc ręcznie usunięty tag
  nie wraca. „!” zostaje w tytule.

## [0.10.0] – 2026-11-15: kropki tagów, usuwanie jednym kliknięciem, menu pod prawym przyciskiem

- Tagi widoczne na każdym wpisie jako kolorowe kropki (mapa, wpisy całodniowe, widok miesiąca);
  zastępują tekstowy dopisek z tagami w mapie.
- Komputer: po najechaniu myszą na wpis pojawia się „×” — usuwa od razu, bez potwierdzenia. Powiadomienie ma
  „Cofnij”; synchronizacja po usunięciu czeka kilka sekund, więc cofnięcie zwykle zdąży przed Google.
  Usuwanie z edycji wpisu też da się cofnąć.
- Komputer: prawy przycisk myszy na wpisie otwiera małe menu: kolory, tagi (zapisują się od razu), „Edytuj”, „Usuń”.

## [0.9.0] – 2026-11-15: przegląd dnia i porządek w widoku miesiąca

- Widok miesiąca: przyciski „mapa” i „miesiąc” są zawsze widoczne; wybrany zakres tygodni ma osobny przycisk
  („2 tyg.”), a „miesiąc” wraca do całego miesiąca.
- Widok miesiąca: w każdym dniu najpierw wpisy z godziną, potem całodniowe i kilkudniowe; w każdej grupie
  alfabetycznie.
- Przegląd dnia: „+N więcej” i nowy przycisk „•••” na dole każdego dnia z wpisami otwierają okienko ze
  wszystkimi wpisami dnia (zamiast przejścia do mapy). Przy każdym „>” (na następny dzień) i „>>” (o tydzień),
  na górze „> wszystkie niepilne” — przenosi wszystko bez tagu „pilne” ani „ważne”. Kliknięcie wpisu go otwiera.
- Powiadomienia mogą mieć przycisk „Cofnij” — przenoszenie z przeglądu dnia da się cofnąć.

## [0.8.1] – 2026-11-15: fokus i domyślny widok

- Poprawka: po otwarciu okna nowego wpisu kursor od razu stoi w polu tytułu (na komputerze okno przy kursorze
  było przez chwilę ukryte i przeglądarka ignorowała ustawienie fokusu).
- Domyślny widok po uruchomieniu: miesiąc.
- TODO: system obsługi konfliktów Google ↔ lokalna baza (plan w `HANDOFF.md`).

## [0.8.0] – 2026-11-15: szukaj i dodaj jednym zdaniem

- Pasek „Szukaj w czasie albo dodaj wpis” naprawdę szuka (wcześniej tylko otwierał nowy wpis):
  tytuły, notatki i tagi, nadchodzące przed minionymi, podświetlenie dopasowania, najbliższe wpisy przy pustym polu.
- Wynik otwiera wpis i przenosi do jego dnia.
- Dodawanie jednym zdaniem po polsku z podglądem: „dentysta jutro 14:30 1h #wizyta”, „urodziny mamy 26.11”,
  „faktury w piątek o 10”, „za 3 dni”, „30m”, „cały dzień”, tagi po początku nazwy.
- Klawisz „/” otwiera wyszukiwanie; „+” na pasku osobno tworzy pusty wpis.
- Okno wyszukiwania u góry ekranu (klawiatura telefonu nie zasłania wyników).

## [0.7.0] – 2026-11-15: przewijanie przez daty i „dziś”

- Przycisk „dziś” w górnym pasku i skrót klawiszowy T: powrót do dzisiejszego dnia w obecnym widoku.
- Mapa: przewijanie w bok bez końca (okno 6 tygodni przesuwa się samo, widok się nie przesuwa).
  Nazwa miesiąca i mały kalendarz podążają za tym, co widać.
- Mapa: kółko myszy nad nagłówkami dni przewija daty; Shift + kółko i gest w bok też.
- Miesiąc: kółko myszy i przesunięcie palcem w pionie zmieniają miesiąc, z animacją przesunięcia.
- Wybrane tygodnie: kółko / gest w bok za krawędzią przechodzi do następnego / poprzedniego zakresu.
- Poprawka: przy jednym wybranym tygodniu siatka nie przewija się już o kilkanaście pikseli w bok.
- Linie godzin rysowane jako tło (szybsze przy dłuższym oknie dni).

## [0.6.0] – 2026-11-15: okno wpisu przy kursorze

- Na komputerze okno nowego wpisu (i edycji) wyskakuje obok kursora, jak w Google Calendar:
  z prawej strony kliknięcia, przy prawej krawędzi ekranu z lewej, przy dole ekranu wyżej.
  Kliknięte miejsce i szkic wpisu zostają widoczne.
- „Więcej” otwiera pełną edycję w tym samym miejscu.
- Okno animuje się z punktu kliknięcia; przy klawiaturze i na telefonie zostaje arkusz od dołu.

## [0.5.0] – 2026-11-15: panel boczny i tagi

- Panel boczny z lewej (☰): przycisk „nowy wpis”, mały kalendarz z numerami tygodni, lista tagów.
  Na komputerze stała kolumna, na telefonie wysuwana szuflada.
- Wybór kilku tygodni w małym kalendarzu (przeciągnięcie albo numer tygodnia). Widoki pokazują
  dokładnie te tygodnie, a ‹ › przesuwają o cały zakres.
- Tagi: wiele na wpis, pole „Tagi” w szybkiej karcie i w pełnej edycji, podpowiedzi, tagi widoczne w mapie.
- Filtr tagów: pokaż / ukryj / „tylko”, „bez tagów”, „pokaż wszystkie”.
- Synchronizacja tagów z Google przez ostatnią linię opisu „Tagi: …”. Opis zmieniony w Google
  (HTML) jest zamieniany na zwykły tekst.
- Na telefonie przełącznik „mapa / miesiąc” jest w szufladzie.
- Szerokość kolumn dni liczona od miejsca obok panelu.
- Baza lokalna v3 (indeks tagów); istniejące wpisy aktualizują się same.
- Ten plik (CHANGELOG.md); usunięta nieaktualna kopia `handoff/wip/`.

> Wersje 0.2.0–0.4.0 powstały w jednej sesji, zanim ustaliliśmy zasadę „wersja = commit”.
> Nie mają osobnych commitów — są zawarte w commicie v0.5.0.

## [0.4.0] – 2026-11-15: zgodność z Google Calendar, część 2

- Rozciąganie za róg: wpis jednodniowy można rozciągnąć na kilka dni (miesiąc: prawy róg; mapa: prawy dolny
  róg wpisu z godziną, prawa krawędź wpisu całodniowego).
- Na komputerze kliknięcie wpisu od razu otwiera pełną edycję, bez „Więcej”.
- Na komputerze okna edycji i ustawień są panelem z prawej, a kalendarz zostaje widoczny.
- Esc i kliknięcie obok zapisują zmiany w istniejącym wpisie także w pełnej edycji. „Anuluj” odrzuca zmiany.
- Plik FEATURES.md z opisem aplikacji.

## [0.3.0] – 2026-11-15: zgodność z Google Calendar, część 1

- Nowy widok miesiąca: nazwy wpisów, paski kilkudniowe, „+N więcej”, wersja na telefon.
- Szybka karta do dodawania i edycji (zmiana nazwy w miejscu), podgląd szkicu na żywo w kalendarzu.
- Przeciąganie wpisów w mapie i w miesiącu, zmiana długości dolną krawędzią.
- Przełącznik „Cały dzień” w pełnej edycji.
- Strzałki ‹ › do zmiany miesiąca i tygodnia.
- Animacje zamykania okien. Spokojniejsze kształty wpisów. Respektowanie ograniczonego ruchu.

## [0.2.0] – 2026-11-15: nowa synchronizacja

- Nowy silnik synchronizacji: kolejka zmian, pobieranie przyrostowe i pełne, wykrywanie usunięć,
  zachowanie kolorów, brak duplikatów, jedna synchronizacja naraz.
- Błąd jednego wpisu nie blokuje reszty kolejki.
- Sesja Google trzymana także po zamknięciu aplikacji. Po jej wygaśnięciu stan „połącz”,
  bez samoczynnego otwierania okna logowania (Safari by je zablokował).
- Wybór kalendarza z listy. Zmiana kalendarza dopiero po potwierdzeniu, a nie przy każdym wpisanym znaku.
- Kropka statusu z licznikiem kolejki i komunikaty.
- Przykładowe wpisy z pierwszej wersji są usuwane i nie trafią do prawdziwego kalendarza.
- Poprawka: mapa otwierała się z dzisiejszym dniem schowanym za kolumną godzin.
- Poprawka: puste pole daty nie psuje już wpisu.

## [0.1.0] – pierwsza wersja (Cursor)

- Mapa dni, widok miesiąca z kropkami, dodawanie i edycja w arkuszu, lokalna baza, podstawowa synchronizacja, PWA.
- Commit `9a8ae06` (tag `v0.1.0`).
