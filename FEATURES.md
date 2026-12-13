# Pulsecal: opis aplikacji i log funkcji

## Czym jest Pulsecal

Pulsecal to kalendarz w stylu Google Calendar, działający jako aplikacja webowa (PWA). Na iPhonie
instaluje się go z Safari przez „Udostępnij → Dodaj do ekranu początkowego” i potem działa jak zwykła aplikacja.

Założenia:

- **Szybszy i przyjemniejszy niż Google Calendar.** Miękkie, „bąblowe” kształty, sprężyste animacje,
  lekkie „przestrzelenie” przy otwieraniu i upuszczaniu.
- **Dane najpierw na urządzeniu.** Wpisy są w lokalnej bazie przeglądarki (IndexedDB), więc kalendarz działa
  od razu i bez internetu. **Google Calendar to kopia zapasowa**: zmiany wysyłają się tam automatycznie,
  a nowe wpisy z Google są regularnie pobierane.
- **Mało tarcia.** Wpis da się dodać jednym tapnięciem i wpisaniem tytułu. W przyszłości na tym oprze się
  szybkie notowanie i inne funkcje pod ADHD.

Technologia: React 19 + TypeScript + Vite, baza Dexie (IndexedDB), animacje framer-motion,
logowanie Google bez własnego serwera (Google Identity Services).

---

## Co aplikacja potrafi

### Widoki

- **Mapa:** 21 dni obok siebie, przewijane w bok, doba w pionie. Wygląd jak w Google Calendar: płaska siatka
  z ciągłymi liniami między dniami, nagłówek z dniem tygodnia i numerem (dziś w kolorowym kółku).
  - Otwiera się z wczorajszym dniem obok dzisiejszego. Minione dni (i ich wpisy) są lekko przygaszone,
    a dzisiejsza kolumna lekko podświetlona.
  - Wpisy całodniowe są w paśmie przyklejonym pod nagłówkami dni, domyślnie na pół wysokości (pół na pół
    z godzinami). Wpisy całodniowe to zwarte paski. Strzałka na dole pasma (w kolumnie godzin) zwija je
    i rozwija, a uchwyt pod nią zmienia podział (dwuklik wraca do połowy).
    Gdy wpisów jest więcej, pasmo przewija się kółkiem.
  - Po otwarciu i po nawigacji obecna godzina jest na środku widocznej części godzin.
  - Linia „teraz” z bąblem, który krąży po małej orbicie (z przodu większy, z tyłu mniejszy).
  - Krótkie wpisy (poniżej ok. pół godziny) są jednolinijkowe, z nazwą i godziną obok siebie. Kwadranse jeden
    po drugim nie nachodzą na siebie.
- **Miesiąc:** układ jak w Google Calendar.
  - Wpisy z godziną: wypełniony kolorem blok (jak całodniowe) z obwódką (w ciemnym motywie grubszą), godzina
    i nazwa.
  - Wpisy całodniowe i kilkudniowe: kolorowe paski przez kilka dni, także przez granicę tygodnia.
  - Kolejność w dniu: najpierw wpisy z godziną, potem całodniowe i kilkudniowe; w każdej grupie alfabetycznie.
  - Gdy wpisy się nie mieszczą: „+N więcej”.
  - **Przegląd dnia:** „+N więcej” albo przycisk „•••” na dole dnia — komórka dnia sprężyście rozsuwa się nad
    kalendarzem (bez osobnego okienka) i po zamknięciu (×, Esc, klik obok) wraca na miejsce. Każdy wpis to jedna
    linia (godzina, nazwa, epik, tagi; „ważne” i „pilne” mają czerwone „!” przed nazwą); wpisy z godziną po
    kolei w czasie, potem całodniowe. W nagłówku liczba
    wpisów osobno dla „low priority” (np. „1 wpis + 10 low priority”).
  - **Przeciąganie z przeglądu dnia:** wiersz wpisu można przeciągnąć (mysz: wciśnij i przesuń; palec: przytrzymaj)
    na dowolny dzień w kalendarzu albo w małym kalendarzu w panelu bocznym. Przegląd znika na czas przeciągania,
    dzień pod kursorem się podświetla, przy kursorze widać datę i godzinę. Godzina zostaje (całodniowy zachowuje
    długość); po puszczeniu przegląd wraca, w powiadomieniu „Cofnij”. Esc albo puszczenie obok nic nie zmienia.
  - **Szybkie przypisywanie („⚡ przypisz”, obok „Grupuj…”):** po kolei wpisy dnia bez epiku albo bez tagu
    (przełącznik „tylko wpisy bez tagu lub bez epiku”, domyślnie włączony; wyłączony = wszystkie wpisy). Nazwa
    wpisu to pole tekstowe (Enter zapisuje), z lewej epiki, z prawej tagi — kliknięcie zapisuje od razu, ponowne
    zdejmuje; ostatnio używane są pierwsze, „szukaj albo nowy…” filtruje, Enter wybiera albo tworzy nowy.
    Gdy wpis ma epik i tag, od razu pokazuje się następny (przełącznik, domyślnie włączony). Klawiatura: 1–9
    epik, Shift+1–9 tag, Enter / → dalej, ← wstecz, Esc koniec (przegląd zostaje).
  - **Grupy w przeglądzie dnia:** wpisy są w bańkach. Domyślnie „na szybko” (estymata 5 min, zielona) i
    „pozostałe”. Pole „Grupuj…” na dole: wybierz albo wpisz dowolny tag lub epik (albo „5 min”) → powstaje nowa
    bańka w kolorze tagu/epiku. Grupa epiku obejmuje też wpisy z jego pod-epików (np. „Zdrowie” zbiera też
    „Zdrowie › internista”). Wpis trafia do pierwszej pasującej grupy od góry — chyba że inna pasująca grupa ma
    pierwszeństwo: przycisk ◎ w nagłówku grupy (◉ = włączone, jedna grupa naraz) sprawia, że wpisy pasujące
    też do innych grup trafiają właśnie do niej, bez zmiany kolejności grup. Grupę przesuwa się wyżej/niżej,
    ciągnąc za uchwyt ⠿ (też „pozostałe”); kółko koloru obok uchwytu zmienia kolor grupy (paleta albo „auto” =
    kolor tagu/epiku); klik w nazwę zwija/rozwija; „>” przenosi całą grupę na następny dzień,
    „×” usuwa grupę (wpisy zostają). Grupy bez wpisów danego dnia są schowane; usuniesz je w „Grupuj…”
    („twoje grupy”). Kolejność, kolory i zwinięcie zapamiętują się na stałe (też w kopii ustawień w Google). Przy każdym
    (przyciski po najechaniu): „P”, „>” przenosi na następny dzień, „>>” o tydzień (godzina zostaje).
    **Proca:** przytrzymaj „>>” (albo od razu pociągnij w górę) i ciągnij jak gumę — na półokręgu wyskakują
    przeniesienia za 2, 3, 4, 5, 6, 7 dni i za 2 tygodnie, nad każdym dzień tygodnia; kierunek wybiera, puszczenie
    przenosi (na dole widać „za 4 dni → niedziela, 6 gru”), puszczenie przy przycisku albo Esc nic nie zmienia.
    „> cały dzień” (dyskretny, w nagłówku) przenosi na następny dzień wszystkie wpisy zaczynające się tego dnia
    (kilkudniowe zaczęte wcześniej zostają), z „Cofnij”. „> wszystkie low priority”
    przenosi na następny dzień wszystko z tagiem „low priority”. „×” usuwa wpis, prawy przycisk
    myszy otwiera jego menu. Każde przeniesienie i usunięcie można cofnąć przyciskiem „Cofnij” w powiadomieniu.
    Po „>”, „>>” albo „×” lista się nie przesuwa: następny wpis staje dokładnie pod kursorem (okno nie zmniejsza
    się aż do zamknięcia), więc można klikać seriami bez ruszania myszką.
  - Na telefonie wszystko jako kolorowe pigułki z samą nazwą.
  - Liczba widocznych wierszy dopasowuje się do wysokości ekranu.
- **2 tygodnie** (przycisk „2 tyg.”): siatka dwóch tygodni od tygodnia z wybranym dniem; strzałki przesuwają
  o dwa tygodnie.
- **Widok domyślny:** najedź na przycisk widoku i kliknij gwiazdkę ☆ — aplikacja będzie się otwierać w tym
  widoku (mapa, miesiąc albo 2 tygodnie). Osobno na każdym urządzeniu; na telefonie gwiazdki są w szufladzie.
- **Nawigacja:**
  - **przycisk „dziś”** w górnym pasku (i klawisz **T**) wraca do dzisiejszego dnia w obecnym widoku
    (z widoku zadań — do kalendarza);
    wybrany zakres tygodni przesuwa się wtedy na bieżący tydzień;
  - strzałki ‹ › przy nazwie okresu (w miesiącu ±1 miesiąc, w mapie ±7 dni, przy wybranych tygodniach
    o tyle tygodni, ile wybrano);
  - przycisk ● na dole wraca do „teraz” w mapie;
  - tapnięcie numeru dnia w miesiącu otwiera ten dzień w mapie.
- **Przewijanie przez daty:**
  - **mapa:** przewijanie w bok nie ma końca — kolejne tygodnie doładowują się same, a widok stoi
    w miejscu. Nazwa miesiąca w górnym pasku i mały kalendarz pokazują to, co widać na ekranie.
    Kółkiem myszy nad nagłówkami dni (albo z Shiftem, albo gestem w bok na touchpadzie) przewija się daty;
    zwykłe kółko nad siatką przewija godziny;
  - **miesiąc:** kółko myszy albo przesunięcie palcem w górę/dół zmienia miesiąc (jeden gest = jeden krok);
  - **wybrane tygodnie:** kółko w bok / gest w bok za krawędzią przechodzi do kolejnego zakresu.

### Panel boczny

- **Gdzie:** przycisk ☰ w lewym górnym rogu. Na komputerze panel jest stałą kolumną z lewej
  (aplikacja pamięta, czy był otwarty). Na telefonie wysuwa się jako szuflada.
- **Przełącznik widoku na telefonie:** „mapa”, „miesiąc” i „2 tyg.” są w szufladzie (jak w aplikacji Google Calendar),
  bo w górnym pasku telefonu brakuje miejsca. Na komputerze zostają w górnym pasku.
- **Mały kalendarz** z numerami tygodni:
  - kliknięcie dnia przechodzi do niego w obecnym widoku;
  - **przeciągnięcie po dniach albo po numerach tygodni wybiera kilka tygodni** (do 6). Główny widok
    pokazuje wtedy dokładnie te tygodnie: w mapie jako kolumny dni, w siatce jako tyle wierszy, ile tygodni;
  - kliknięcie numeru tygodnia pokazuje ten jeden tydzień (dni wypełniają wtedy szerokość ekranu);
  - górny pasek pokazuje zakres („16 – 29 lis 2026”), a × wraca do zwykłego widoku.
- **Przypięte epiki:** paski postępu przypiętych epików (opisane w „Zadania i epiki”).
- **Tagi:** lista wszystkich tagów z liczbą wpisów, opisana niżej.
- **Odnośniki na dole:** „kalendarz”, „zadania i epiki” (z liczbą niezrobionych zadań), „projekty”, „ustawienia” i „motyw”
  (auto / jasny / ciemny). Tu będą dochodzić kolejne funkcje.
- **Ustawienia:** godziny produktywności, długość wpisu z „P”, od ilu dni plakietka deadline'u jest niebieska
  (z podglądem skali), po ilu przeniesieniach podpowiedzieć pierwszy krok, „Zawsze pełna edycja po kliknięciu wpisu” (tylko to urządzenie) i przycisk „Google Calendar…”.
- **Animacje** (ustawienia → „animacje”, tylko to urządzenie): „pełne” (sprężyste, z odbiciem), „szybkie”
  (domyślne: te same sprężyny ok. 2,4× szybciej, treść od razu), „minimalne” (jak szybkie, ale przegląd dnia
  otwiera się i zamyka natychmiast) albo „wyłączone” (wszystko natychmiast).
  Otwarcie wpisu czy przeglądu dnia nie przelicza już całego kalendarza, więc okno pojawia się szybciej.
- **Zachęty i osiągnięcia** (ustawienia → „zachęty”, tylko to urządzenie): po zamknięciu zadania / epiku
  (status „zrobione”) albo usunięciu wpisu / zadania u góry ekranu na chwilę wyskakuje sprężysty dymek
  („Świetna robota!”, kilka pod rząd → „On fire! 🔥 ×3”, „Nie do zatrzymania!”). Dymek nie łapie kliknięć.
  Zamknięcie albo usunięcie długo przekładanego wpisu (co najmniej tyle przeniesień, ile wynosi próg „prostego
  kroku”) daje większy, złoty dymek z przekreślonym licznikiem ↷N („W końcu zrobione!”).
  18 mini-osiągnięć (3 ukryte); nowe pokazuje się pod dymkiem, a pełna lista z postępem jest pod przyciskiem
  „🏆 osiągnięcia”. Do wyboru: „wszystko”, „tylko osiągnięcia” albo „nic”.

### Tagi

- **Wiele tagów na wpis**, np. „przypomnienie”, „wizyta”, „remont mieszkania”, „przy komputerze”.
  Tagi mogą mieć spacje i wielkie litery („ADHD”, „Praca”); „Praca” i „praca” to ten sam tag.
- **Lista tagów w panelu** jest zwarta. Przyciski (kolor, „koloruj”, „tylko”, ×) pokazują się po najechaniu
  jako nakładka z prawej; włączone „koloruj” widać jako mały kwadracik w kolorze tagu.
- **Usuwanie tagu:** „×” przy tagu usuwa go ze wszystkich wpisów (też jego filtr, kolor, „koloruj” i reguły,
  które go dodają), z „Cofnij”. Domyślnych tagów nie da się usunąć.
- **Domyślne tagi:** „ważne” (koralowy) i „low priority” (szary) są zawsze na liście i w podpowiedziach, nawet
  bez wpisów. „low priority” przenosi „> wszystkie low priority” w przeglądzie dnia.
- **Low priority mniej przytłacza:** wpisy z tagiem „low priority” są przygaszone i szarawe w miesiącu, w mapie
  i w przeglądzie dnia; po najechaniu wracają do pełnego koloru.
- **Reguły tagów** (panel boczny → „tagi” → „reguły”): „zawiera słowo → tag” (słowo w tytule lub notatce, np.
  „dentysta” → „wizyta”; całe słowa, bez względu na wielkość liter) albo „tytuł zaczyna się od → tag”.
  Działają przy zapisie, w szybkim dodawaniu i dla wpisów z Google; tylko dodają tagi (tag usunięty ręcznie
  nie wraca przy kolejnym zapisie).
- **Odświeżenie tagów:** przycisk „↻” obok „reguły” (albo „Zastosuj do wpisów od dziś” w oknie reguł)
  przechodzi po wszystkich wpisach od dziś w przód i dopisuje tagi z reguł, z „Cofnij”. Przeszłe wpisy
  zostają nietknięte.
- **Domyślna reguła „!” → „ważne”:** tytuł zaczynający się od „!” (np. „!zapłacić czynsz”) dostaje tag „ważne”.
  To zwykła reguła na liście: można ją usunąć albo zmienić tag (usuń i dodaj własną).
- **Dodawanie:** w szybkiej karcie i w pełnej edycji jest pole „Tagi”.
  - Wpisz nazwę i naciśnij Enter albo przecinek (można też wkleić „a, b, c”).
  - Pod polem są już używane tagi do dodania jednym tapnięciem.
  - × na tagu go usuwa, a Backspace w pustym polu usuwa ostatni.
- **Na wpisach** tagi widać jako kolorowe kropki przed tytułem (kolor tagu jak w panelu bocznym).
- **Kolor tagu:** w panelu bocznym po najechaniu na tag — kółko z kolorem otwiera wybór koloru, „↺” wraca
  do automatycznego (wyliczanego z nazwy).
- **„koloruj”:** przy tagu w panelu bocznym. Włączone = wpisy z tym tagiem są pokazywane w kolorze tagu
  (gdy wpis ma kilka takich tagów, wygrywa pierwszy). To tylko wygląd w Pulsecal: własny kolor wpisu
  i kolor w Google się nie zmieniają, więc po wyłączeniu wszystko wraca. Zapisuje się w kopii ustawień.
- **Zmiana nazwy tagu:** kliknięcie nazwy tagu w panelu bocznym → pole edycji, Enter zapisuje, Esc anuluje.
  Zmienia nazwę we wszystkich wpisach (także przeszłych), w regułach, filtrze, kolorze i „koloruj”.
  Nazwa istniejącego tagu = scalenie obu tagów. Z „Cofnij”.
- **Ukrywanie i pokazywanie** w panelu bocznym:
  - odznaczenie tagu ukrywa jego wpisy;
  - „tylko” pokazuje wyłącznie ten tag;
  - „pokaż wszystkie” wyłącza filtr;
  - jest też pozycja „bez tagów”.

  Wpis z kilkoma tagami jest widoczny, jeśli choć jeden z nich jest zaznaczony, więc „tylko remont”
  pokaże wszystko, co dotyczy remontu. Filtr jest zapamiętany na urządzeniu. Jeśli zapisany wpis znika
  przez filtr, aplikacja o tym mówi.
- **W Google Calendar** tagi są w opisie wydarzenia, jako ostatnia linia:

  ```
  Kupić farbę do kuchni

  Tagi: remont mieszkania, przypomnienie
  ```

  Taką linię można też dopisać lub zmienić w samym Google Calendar, a Pulsecal ją odczyta
  (działa też „Tags:”). Musi to być ostatnia linia opisu.

### Dodawanie wpisów

- **Tapnięcie w puste miejsce** otwiera szybką kartę z kursorem w polu tytułu, a Enter zapisuje.
  - **Mapa:** wpis o godzinie, w którą tapnięto (45 min).
  - **Wiersz całodniowy w mapie:** wpis na cały dzień.
  - **Miesiąc:** wpis na cały dzień, a przycisk „+ godzina” zamienia go na wpis z godziną (jak w Google).
  - **„+” na pasku na dole:** wpis od najbliższego kwadransa.
  - **Jednym zdaniem:** przez wyszukiwarkę, opisane niżej.
- **Podgląd na żywo:** szkic od razu widać w kalendarzu (przerywana ramka), a tytuł zmienia się w trakcie pisania.
- Tapnięcie obok karty przy nowym wpisie zamyka ją bez zapisu (jak w Google).

### Szukaj i dodaj jednym zdaniem

- **Otwieranie:** pasek „Szukaj w czasie albo dodaj wpis” na dole albo klawisz **/** na komputerze.
  Okno pojawia się u góry ekranu (na telefonie klawiatura nie zasłania wyników).
- **Szukanie:** w tytułach, notatkach i tagach („#remont” też działa). Najpierw nadchodzące, potem minione;
  pasujący tekst jest podświetlony. Puste pole pokazuje najbliższe wpisy.
  Kliknięcie wyniku (albo Enter) przenosi do tego dnia i otwiera wpis.
- **Dodawanie jednym zdaniem:** na górze listy jest „Utwórz „…”” z podglądem, co zostanie zapisane. Rozumie:
  - dni: „dziś”, „jutro”, „pojutro”, „w piątek”, „za 3 dni”, „za tydzień”, „26.11”, „26.11.2027”, „2026-11-26”;
  - godziny: „14:30”, „o 10”, „9:00-10:30”, „o 9-11”;
  - długość: „30m”, „45 min”, „1h”, „1,5 h”, „2 godz”;
  - „cały dzień”;
  - tagi: „#wizyta” (wystarczy początek nazwy, jeśli pasuje tylko do jednego istniejącego tagu, np. „#rem”).

  Bez daty i godziny: dziś od najbliższego kwadransa. Data bez godziny: cały dzień.
  Przykład: „dentysta jutro 14:30 1h #wizyta”.
- **Enter:** jeśli w tekście jest data albo godzina, tworzy wpis; inaczej otwiera pierwszy wynik.
  Strzałki zmieniają zaznaczenie, Esc zamyka.

### Edycja i zmiana nazwy

- **Telefon:** tapnięcie wpisu otwiera szybką kartę. Tytuł jest tam polem do edycji, więc zmiana nazwy
  to jedno tapnięcie. Do tego przełącznik „cały dzień”, kolory oraz przyciski Usuń, Więcej i Zapisz.
- **×** w prawym górnym rogu zamyka szybką kartę, pełną edycję, menu pod prawym przyciskiem i przegląd dnia
  (jak klik obok: zmiany w istniejącym wpisie się zapisują).
- **Komputer:** kliknięcie wpisu od razu otwiera pełną edycję, bez klikania „Więcej”. Na telefonie też można
  tak ustawić („ustawienia” → „Zawsze pełna edycja po kliknięciu wpisu”).
  Okno (pełna edycja i karta nowego wpisu) **wyskakuje obok kursora**: z prawej, a przy prawej krawędzi
  ekranu z lewej. Kliknięte miejsce zostaje widoczne, a zmiany widać w kalendarzu na żywo.
  Ustawienia otwierają się jako panel z prawej. Okienka przy kursorze nie blokują ekranu: kliknięcie obok
  zamyka okienko i od razu działa (np. otwiera inny wpis).
- **Szybkie akcje na komputerze:**
  - po najechaniu myszą na wpis pojawia się „×” — usuwa od razu, bez pytania; w powiadomieniu jest „Cofnij”;
  - prawy przycisk myszy na wpisie: menu z kolorami, tagami (zapisują się od razu), „Edytuj”, „Usuń” i „OK”
    (zamyka menu).
- **Pełna edycja:** tytuł, przełącznik „Cały dzień” (wtedy same daty od–do), start i koniec, deadline, notatka,
  kolor. Data wybierana z kalendarzyka z tygodniem od poniedziałku (na iPhonie systemowe kółko), godzina osobno.
  Zmiana startu zachowuje długość wpisu.
- **Pole godziny (jak w Google):** zawsze 24 h, bez AM/PM. Kliknięcie otwiera listę co 15 minut przewiniętą do
  wybranej godziny; przy końcu lista zaczyna się od startu i pokazuje długość („16:30 (1 godz.)”). Można też
  wpisać „9”, „930”, „9:30”, „21” i Enter (Esc cofa). Na iPhonie systemowe kółko.
- **Deadline:** „+ ustaw deadline” w pełnej edycji (domyślnie za tydzień, data z kalendarzyka, „×” usuwa).
  Na wpisie w mapie, miesiącu i przeglądzie dnia widać wtedy plakietkę z liczbą dni **od dnia, na który wpis
  jest zaplanowany, do deadline'u** („12d”, „2d”, „0d” = w dniu deadline'u), więc przeniesienie wpisu zmienia
  liczbę. Wpis zaplanowany po deadlinie ma minus („−2d”, lekko pulsuje). Powyżej progu z ustawień (domyślnie
  7 dni) niebieska, poniżej od bursztynowej do czerwonej, po terminie ciemnoczerwona. Synchronizuje się
  z Google (ukryte dane wpisu).
- **Zamykanie:**
  - kliknięcie obok albo Esc zapisuje zmiany w istniejącym wpisie;
  - „Anuluj” zamyka bez zapisu.

### Przesuwanie i rozciąganie

- **Gest:** myszą wystarczy chwycić i przeciągnąć. Palcem trzeba przytrzymać wpis około 0,3 s i wtedy
  przeciągnąć. Zwykły ruch palcem dalej przewija kalendarz. Esc anuluje przeciąganie.
- **Mapa:**
  - przesuwanie wpisu z godziną co 15 minut, także na inny dzień;
  - **dolna krawędź:** zmiana godziny końca;
  - **prawy dolny róg:** w dół późniejszy koniec, w bok koniec w innym dniu (wpis jednodniowy staje się kilkudniowy);
  - wpisy całodniowe: przesuwanie między dniami, a **prawa krawędź** rozciąga je na kolejne dni.
- **Miesiąc:**
  - przeciągnięcie wpisu na inny dzień (godzina zostaje ta sama);
  - **prawy róg** wpisu rozciąga go na kolejne dni albo skraca (godzina końca zostaje ta sama).
- **Wygląd:** podczas przeciągania oryginał blednie, a nad nim płynie kopia. Dni docelowe są podświetlone.
  Po upuszczeniu wpis od razu stoi w nowym miejscu i lekko się „sprężynuje”.

### Estymata czasowa

- Szybkie przyciski **5min / 30min / 1h / 2h+** tuż pod tytułem w szybkiej karcie i w pełnej edycji, a także
  w menu pod prawym przyciskiem. Ponowne kliknięcie wybranej usuwa estymatę.
- **„?”** (nie wiem): pozwala zapisać wpis przy „Wymagaj estymaty”, ale nic się nie zapisuje ani nie wyświetla.
- Widać ją w nawiasie za tytułem, np. „Dentysta (30min)”: w mapie, w miesiącu i w przeglądzie dnia.
- W epiku: „zostało ~3h 35min” = suma estymat wpisów niezrobionych zadań (z pod-epikami) — w nagłówku grupy
  epiku na liście, w szczegółach epiku i przy przypiętym epiku w panelu bocznym („2/9 · ~30min”).
- „ustawienia” → „Wymagaj estymaty przy dodawaniu wpisu”: nowego wpisu nie da się zapisać bez estymaty
  (szybkie dodawanie z wyszukiwania otwiera wtedy kartę wpisu).
- Synchronizuje się z Google; ustawienie jest w kopii ustawień.

### Licznik przeniesień

- **Tryb skupienia** (domyślnie włączony): podpowiedź „prosty krok” to pełny ekran bez rozpraszaczy — nowa nazwa
  (pierwszy, mały krok), estymata i „kolejne kroki” (do notatki jako lista). Przez N sekund („ustawienia” →
  „przenoszenie”, domyślnie 5) nie da się pominąć ani zamknąć (Esc i „pomiń” tylko potrząsają oknem, odliczanie
  na przycisku); można tylko zapisać zmianę. Potem „pomiń” (Esc) i „nie pytaj przy tym wpisie”. Wyłączony =
  dawne okno pełnej edycji z kursorem w tytule.
- **Serce:** w przeglądzie dnia licznik ↷N wpisu przeniesionego więcej niż N razy („ustawienia” → „przenoszenie”,
  domyślnie 20) jest czerwony i pulsuje jak serce (podwójne „tuk-tuk”).
- Wpis liczy, ile razy trafił na inny dzień (przeciągnięcie, „>”/„>>”, zmiana daty, przeniesienie w Google).
  Widać to jako „↷N” na wpisie, w przeglądzie dnia i w edycji. Zmiana godziny w tym samym dniu się nie liczy.
- Co N przeniesień („ustawienia”, domyślnie 10) pojawia się krótka informacja i od razu otwiera się pełna edycja
  wpisu z kursorem w tytule i podpowiedzią „Zacznij od prostego kroku — wpisz go jako tytuł”. N liczy się od
  ostatniej podpowiedzi: po niej wpis można znowu przenieść N razy, zanim pojawi się ponownie. Przeniesienie
  z przeglądu dnia: przegląd chowa się na czas tego okna i wraca po jego zamknięciu.
- **Bez podpowiedzi dla jednego wpisu:** „nie pytaj przy tym wpisie” w oknie podpowiedzi albo „wyłącz podpowiedź”
  przy „↷ przeniesiony N×” w edycji i szybkiej karcie (wtedy widać „🔕 bez podpowiedzi”; kliknięcie włącza ją
  z powrotem). Licznik dalej liczy; ustawienie synchronizuje się z Google.

### Przycisk „P” — godziny produktywności

- **„P”** po najechaniu myszą na wpis (w mapie i w miesiącu) albo przełącznik „P” w pełnej edycji: wpis trafia
  w najbliższe wolne miejsce tego dnia w godzinach produktywności (ustawienia, domyślnie 9:00–17:00). Dziś —
  nie wcześniej niż teraz. Wolne = bez nachodzenia na inne wpisy z godziną (całodniowe nie przeszkadzają).
- Wpis całodniowy dostaje ustawioną długość (domyślnie 15 min), wpis z godziną zachowuje swoją.
- Wpis z „P” przeniesiony na inny dzień (przeciągnięcie w mapie albo w miesiącu, „>”/„>>”, zmiana daty w edycji)
  zawsze dostaje najbliższą wolną godzinę w nowym dniu, nawet gdy upuszczono go na konkretną godzinę.
- „P” jest też w przeglądzie dnia, przy każdym wpisie obok „>” i „>>”.
- Włączone „P” widać jako zieloną plakietkę na wpisie. Ponowne kliknięcie wyłącza (godzina zostaje).
  Synchronizuje się z Google.
- „P” nigdy nie planuje w przeszłość: dla wpisu z minionego dnia (albo dzisiejszego, który już minął) szuka
  od teraz — dziś po obecnej godzinie, potem w kolejnych dniach.
- Kliknięcie „P”, gdy tego dnia nie ma wolnego miejsca: wpis trafia na następny dzień (albo dalszy, do 2 tygodni
  naprzód), z powiadomieniem i „Cofnij”. Liczy się jako przeniesienie. Przy przeciąganiu na pełny dzień wpis
  zostaje tam, gdzie go upuszczono (z powiadomieniem).

### Zadania i epiki

Prosta „jira” do spraw osobistych — trzeci widok „zadania” (obok „mapa” i „miesiąc”), w układzie jak w Jirze.

- **Epik** to większa sprawa (np. „remont kuchni”). W epiku są **zadania** i mniejsze epiki. Każde zadanie i epik
  ma klucz jak w Jirze: PC-1, PC-2… Przycisk „?” w widoku zadań krótko to wyjaśnia.
- **Zadanie może mieć termin w kalendarzu** (◷ przy nazwie; klik otwiera wpis), ale nie musi:
  - „+ zaplanuj” tuż za nazwą każdego zadania bez terminu (lista zadań, zawartość epiku, szczegóły zadania)
    tworzy wpis z nazwą zadania, w jego epiku, powiązany z zadaniem;
  - **przytrzymanie „zaplanuj”** zaczyna przeciąganie: widok przełącza się na kalendarz, karta zadania płynie
    pod kursorem (z podpowiedzią dnia / godziny), a upuszczenie na dzień (miesiąc, pasmo całodniowe → cały dzień)
    albo na godzinę w mapie otwiera okienko nowego wpisu do uzupełnienia. Esc albo upuszczenie obok anuluje;
  - dowolny wpis dodany do epiku (pole „Epik”) pojawia się w epiku jako zadanie z datą — ze statusem,
    priorytetem, komentarzami i własnymi polami (istniejące wpisy w epikach dostały zadania same);
  - status zadania z wpisem jest automatyczny: „zrobione”, gdy wpis się skończy. Zmieniony ręcznie zostaje
    Twój („przywróć automatyczny” w szczegółach);
  - wpis powtarzalny = jedno zadanie dla całej serii (↻ najbliższe wystąpienie), status ręczny;
  - nazwa i epik zadania i jego wpisu zmieniają się razem.
- **Panel epików** (po lewej): drzewo epików z paskiem postępu. Kliknięcie filtruje widok do epiku (z jego
  pod-epikami), „⋯” otwiera szczegóły, „+ epik” dodaje nowy. Na telefonie zamiast panelu jest lista wyboru.
- **Lista:** tabela z kolumnami typ, klucz, podsumowanie, epik, priorytet, termin, szacunek, status.
  Grupowanie: po epiku (domyślnie; nagłówek grupy z kluczem, statusem i postępem epiku), po statusie,
  po priorytecie albo bez grup. Sortowanie: kolejność, priorytet, termin.
  Szukanie (nazwa, opis, klucz) i „ukryj zrobione”. Status zmienia się od razu z listy.
- **Tablica:** kolumny do zrobienia / w toku / zrobione z kartami (nazwa, epik, klucz, termin, szacunek,
  priorytet). Przeciągnięcie karty do innej kolumny zmienia status. „+ utwórz” w każdej kolumnie i grupie.
- **Szczegóły** (kliknięcie nazwy), jak zgłoszenie w Jirze: po lewej nazwa, duży opis i (w epiku) zawartość
  z datami ◷, „+ utwórz” i „+ zaplanuj w kalendarzu”; po prawej status i panel „szczegóły”: rodzaj,
  priorytet (od najwyższego do najniższego), termin (po terminie na czerwono), kalendarz (◷ wpis albo
  „+ zaplanuj”), szacunek, epik nadrzędny,
  własne pola, daty utworzenia i zmiany. Zamknięcie zapisuje zmiany.
- **Własne pola** („pola” w pasku albo w szczegółach): tekst, liczba albo lista wyboru (np. „kontekst: dom,
  praca”). Pokazują się w szczegółach każdego zadania; definicje są w kopii ustawień w Google.
- **Postęp epiku:** zrobione zadania, razem z pod-epikami.
- **Usuwanie:** zawartość epiku przechodzi piętro wyżej. Usunięcie zadania zostawia jego wpis w kalendarzu (bez
  epiku), usunięcie wpisu zostawia zadanie bez terminu, a wyjęcie wpisu z epiku usuwa jego zadanie. Z „Cofnij”.
- **Wpis w epiku:** pole „Epik” w szybkiej karcie, w pełnej edycji i w menu pod prawym przyciskiem. Kliknij,
  wpisz nazwę i Enter: lista pod polem podpowiada istniejące epiki, a nowa nazwa od razu tworzy epik i przypisuje
  do niego wpis. „×” usuwa wpis z epiku. Kliknięcie etykiety epiku na wpisie w kalendarzu otwiera szczegóły
  epiku. Wpis w epiku ma w kalendarzu
  etykietę z nazwą epiku w kolorze epiku; po najechaniu myszą etykieta odjeżdża w lewo i robi miejsce na „P” i „×”.
- **Komentarze** (w szczegółach, pod opisem): „Dodaj komentarz…” (Ctrl+Enter albo „Dodaj”), lista od
  najnowszego z datą, „edytuj” i „usuń” (z potwierdzeniem). Zapisują się od razu; niedodany komentarz dodaje się
  przy zamknięciu okna. Na liście i na tablicy przy zadaniu jest dymek z liczbą komentarzy, a szukanie
  przeszukuje też komentarze.
- **Epik na kalendarzu:** przeciągnij przypięty epik z panelu bocznego na dzień (mysz: chwyć i przesuń,
  telefon: przytrzymaj). Tego dnia epik jest specjalnym wpisem całodniowym na dwa wiersze: nazwa, a pod nią
  przesuwający się pasek z nazwami zadań (jak pasek wiadomości w TV; niezrobione najpierw, zrobione z ✓).
  Najechanie zatrzymuje pasek, klik otwiera epik, a sam baner da się przeciągnąć na inny dzień (z „Cofnij”). W szczegółach epiku „na kalendarzu”: zmiana dnia, „×” zdejmuje,
  „+ pokaż” stawia na dziś. W miesiącu (dwa pasy na górze dnia) i w mapie (góra pasma całodniowego).
- **Przypięte epiki:** pinezka przy epiku w panelu epików albo „przypnij” w szczegółach epiku. Przypięte epiki
  są w panelu bocznym jako paski postępu (zrobione zadania / wszystkie, z pod-epikami); kolor od koralowego
  (mało) do zielonego (gotowe). Od 80% pasek pulsuje, a gdy w epiku nic się nie zmieniło od 7 dni, przygasa
  i „śpi” (unoszące się zZz). Kliknięcie otwiera szczegóły epiku.
- **Kopia w Google:** każde zadanie i epik to osobny ukryty wpis 2 stycznia 2099 („Pulsecal — epik: …”),
  razem z priorytetem, terminem, szacunkiem, własnymi polami, komentarzami i przypięciem. Przypisanie wpisu do epiku też synchronizuje się
  z Google (w ukrytych danych wpisu).

### Projekty

- **Projekt = grafika + opis + epiki wokół niej.** Widok „projekty” (panel boczny). Na start: „Auto”
  (symboliczny samochód) i „Ja” (symboliczny człowiek). „+ projekt” dodaje kolejny (nazwa i grafika: auto
  albo człowiek); grafikę i nazwę zmienisz też później, „usuń” kasuje projekt (epiki zostają, z „Cofnij”).
- **Własna grafika:** „🖼️ własna…” w przełączniku grafiki (i przy tworzeniu projektu) wgrywa plik: zdjęcie,
  rysunek, PNG z przezroczystym tłem. Grafika zmniejsza się przy wgraniu (do 640 px). „zmień plik…” wgrywa inną;
  przełącznik pozwala wrócić do auta / człowieka i z powrotem do własnej. Postęp odsłania ją w kolorze od dołu
  (reszta jest szara i przygaszona).
- **Rozmiar grafiki:** okrągły uchwyt w prawym dolnym rogu grafiki (po najechaniu na płótno; na telefonie zawsze
  widoczny) — przeciągnij, żeby powiększyć lub zmniejszyć grafikę wokół jej środka. Strzałki zostają w tych samych
  miejscach grafiki. „NN% ↺” przywraca domyślny rozmiar; na uchwycie działają też strzałki klawiatury (±5%).
- **Epiki na płótnie:** „+ połóż epik” kładzie dowolny epik obok grafiki (nowa nazwa od razu tworzy epik).
  Karty przeciągasz myszą albo palcem, gdzie chcesz; pozycje są te same na każdym urządzeniu. Karta pokazuje
  postęp epiku, kliknięcie otwiera epik, „×” zdejmuje go z projektu.
- **Łamane strzałki:** „↗” na karcie rysuje cienką strzałkę z odcinków poziomych i pionowych do najbliższego
  miejsca grafiki (auto: koła, szyby, dach, maska, bagażnik, drzwi, światło; człowiek: głowa, tułów, ręce,
  nogi, stopy). Koniec strzałki można przeciągnąć w dowolne miejsce.
- **Postęp projektu:** zrobione zadania ze wszystkich epików na płótnie (z pod-epikami; pod-epik leżący obok
  swojego epiku liczy się raz). Grafika wypełnia się kolorem od dołu (koralowy → żółty → zielony), przy 100%
  podskakuje: „🏁 projekt ukończony!”. Na przyciskach projektów widać procent.
- **Podgląd po zamknięciu zadania:** zadanie oznaczone jako zrobione (lista, tablica, szczegóły) albo usunięty
  wpis z epiku, który leży w projekcie → z boku na ok. 5 s wysuwa się podgląd projektu; grafika dopełnia się
  do nowego postępu, obok „+1”. Staje po przeciwnej stronie niż przegląd dnia, najechanie myszą go zatrzymuje,
  kliknięcie otwiera projekt. W samym widoku „projekty” się nie pokazuje.
- **Kopia w Google:** każdy projekt to ukryty wpis 2 stycznia 2099 („Pulsecal — projekt: …”). Projekty startowe
  wysyłają się dopiero po pierwszej zmianie, więc drugie urządzenie nie nadpisze ich pustą wersją. Wgrana grafika
  ma osobny ukryty wpis („Pulsecal — grafika projektu”); gdyby Google jej nie przyjął, zostaje tylko na tym
  urządzeniu (jedno ostrzeżenie), a na innych w jej miejscu widać „grafika się wczytuje…”.

### Synchronizacja z Google Calendar

- **Połączenie:** w ustawieniach (kropka w prawym górnym rogu) wkleja się OAuth Client ID i klika „Połącz”.
  Po połączeniu kalendarz wybiera się z listy.
- **Wysyłanie:** każda zmiana trafia najpierw do lokalnej kolejki, a do Google wysyła się po ~1 s.
  Bez internetu kolejka czeka i wysyła się po jego powrocie.
- **Pobieranie:**
  - co 30 s (ustawialne, minimum 10 s), tylko gdy aplikacja jest na ekranie;
  - od razu po powrocie do aplikacji i po odzyskaniu internetu;
  - co 10 minut pełne odświeżenie, które wykrywa też wpisy usunięte w Google.
- **Wydarzenia cykliczne:** każde wystąpienie serii jest osobnym wpisem. Zmiana całej serii w Google
  („wszystkie wydarzenia” albo „to i następne”), łącznie ze zmianą godziny i usunięciem serii, pojawia się
  przy najbliższym odpytaniu: stare wystąpienia znikają, nowe się dodają. Edycja wystąpienia w Pulsecal
  dotyczy tylko tego jednego (jak „to wydarzenie” w Google). Tagi z reguł na wystąpieniach serii są tylko
  lokalne, żeby nie odłączać ich od serii w Google.
- **Konflikty:** wygrywa nowsza zmiana. Niewysłana lokalna zmiana nie zostanie nadpisana starszą wersją z Google.
- **Kolory:** zachowują się po synchronizacji, także między urządzeniami. Wpisy z kolorem z Google (także
  z etykietą koloru) mają dokładnie ten kolor co w Google; wpisy bez koloru — kolor kalendarza.
- **Kropka statusu:**
  - zielona: zsynchronizowane;
  - pulsująca: synchronizuje;
  - bursztynowa z napisem „połącz”: sesja Google wygasła, kliknięcie od razu loguje ponownie;
  - szara: wyłączone albo offline;
  - czerwona: błąd.

  Liczba obok kropki to wpisy czekające na wysłanie.
- **Kopia ustawień:** ukryte tagi, reguły tagów, interwał odpytywania, panel boczny i motyw zapisują się też
  w Google, w ukrytym wpisie „Pulsecal — ustawienia (nie usuwaj)” z 1 stycznia 2099. Na nowym urządzeniu
  po połączeniu odtwarzają się same (albo po kliknięciu „Przywróć”, jeśli tu były już zmieniane).
- **Stare kopie z 2000 roku:** do v0.59 ukryte kopie leżały na 1–2 stycznia 2000. Przycisk „Przenieś stare kopie
  z 2000 r. na 2099 r.” w oknie „Google Calendar” przenosi je (zmienia tylko datę, z postępem i podsumowaniem).
- **Komunikaty:** krótkie, sprężyste powiadomienia nad dolnym paskiem.

### Wygląd i dostępność

- **Kolory i czcionki:** ciepła „papierowa” paleta, czcionki Fraunces (nagłówki) i Outfit (interfejs).
- **Animacje:** wpisy delikatnie zmieniają kształt, a okna wjeżdżają sprężyście i zjeżdżają przy zamykaniu.
- **Ograniczony ruch:** gdy jest włączony w systemie, animacje się wyłączają.
- **Tryb ciemny:** na dole panelu bocznego „motyw: auto / jasny / ciemny”; auto podąża za ustawieniem systemu.
- **PWA:** instalowalne, działa offline. Ikona to niebieska kartka kalendarza z czterema kolorowymi „blobami”
  (czerwony, żółty, zielony, niebieski) na białym kafelku. Nowa wersja instaluje się sama.
- **Stały serwer na komputerze:** Pulsecal uruchamia się sam po zalogowaniu do Windows, w tle i bez okna,
  pod adresem `http://localhost:5173` (też w sieci lokalnej). Działa na nim zawsze ostatnia wydana wersja:
  po każdym nowym commicie serwer w ciągu kilkunastu sekund sam ją buduje i podmienia, a otwarta aplikacja
  aktualizuje się sama. Niezapisane zmiany w kodzie na niego nie trafiają. Stan: `npm run serve:status`.

---

## Log zmian

Historia wersji jest w [CHANGELOG.md](CHANGELOG.md).

---

## Ograniczenia i plany

- **Ponowne logowanie do Google mniej więcej co godzinę** (jedno kliknięcie w kropkę). Bez własnego
  serwera Google nie daje trwałego dostępu. Da się to zmienić, dodając mały backend.
- **Brak synchronizacji w tle na iPhonie.** iOS nie pozwala aplikacjom webowym działać w tle,
  więc synchronizacja odbywa się, gdy aplikacja jest otwarta.
- **Wpis kilkudniowy z godziną** rysuje się w mapie jako wysokie kolumny przez kilka dni.
  Google przenosi takie wpisy do wiersza całodniowego.
- **Wymaga sprawdzenia na iPhonie:** przytrzymanie i przeciąganie palcem oraz klawiatura po tapnięciu w tytuł.
- **Tagi:** nie ma jeszcze zmiany nazwy ani usuwania tagu we wszystkich wpisach naraz, ani własnych kolorów
  tagów (kolor wynika z nazwy). Tag usunięty ze wszystkich wpisów znika z listy.
- **Opis z formatowaniem z Google** (pogrubienia, linki) po edycji wpisu w Pulsecal wraca do Google
  jako zwykły tekst.
- **Konflikty z Google:** gdy ten sam wpis zmieni się jednocześnie w Pulsecal i w Google, wygrywa nowsza
  zmiana, a druga przepada. Porządna obsługa konfliktów jest na liście TODO w `HANDOFF.md`.
- **Planowane** (kolejność w `HANDOFF.md`):
  - szersza mapa z przewijaniem bez końca;
  - zamykanie okien gestem w dół;
  - szybkie wyszukiwanie i dodawanie z paska („jutro 14:30”);
  - szybkie przyciski akcji w karcie wpisu;
  - tryb ciemny i skróty klawiszowe;
  - funkcje pod ADHD.
