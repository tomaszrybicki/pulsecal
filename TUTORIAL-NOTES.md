# Notatki do samouczka

Rzeczy, które warto pokazać w przyszłym samouczku (tutorialu) Pulsecal: ukryte gesty, skróty i funkcje,
których nie widać na pierwszy rzut oka. Każda nowa taka funkcja dostaje tu wpis, a potem z tej listy
powstanie samouczek.

Format wpisu: **gdzie** → **co zrobić** → **co się stanie**, w nawiasie wersja, w której funkcja się pojawiła.

## Do pokazania

### Przegląd dnia

- **Proca na „>>”** (v0.56.0): w przeglądzie dnia przytrzymaj „>>” przy wpisie (albo od razu pociągnij kursor
  w górę) i ciągnij jak gumę od procy. Na półokręgu wyskakują przeniesienia za 2, 3, 4, 5, 6, 7 dni
  i za 2 tygodnie, a nad każdym dzień tygodnia (np. „wtorek”). Kierunek pociągnięcia wybiera dzień (na dole
  widać też datę), puszczenie wysyła tam wpis. Puszczenie blisko przycisku albo Esc nic nie zmienia; zwykłe
  kliknięcie „>>” dalej przenosi o tydzień. Działa też palcem (przytrzymaj i ciągnij).
- **Kliknij seriami** (v0.47.0): po „>”, „>>” albo „×” następny wpis podjeżdża pod kursor, więc można klikać
  bez ruszania myszką.
- **Pierwszeństwo grupy ◎** (v0.50.0): ◎ w nagłówku grupy sprawia, że wpisy pasujące do kilku grup trafiają do niej.
- **Przycisk „•••”** w komórce widoku miesiąca otwiera przegląd dnia (v0.55.1: większy).
- **Przeciągnij wpis z przeglądu dnia** (v0.59.0): chwyć wiersz i upuść na dowolny dzień w kalendarzu — także na
  mały kalendarz w panelu bocznym (np. przyszły miesiąc). Przegląd na chwilę znika i wraca po puszczeniu.
- **„⚡ przypisz”** (v0.58.0): przy polu „Grupuj…” na dole przeglądu dnia — przelatujesz po wpisach bez epiku
  albo tagu; klik epiku z lewej i tagu z prawej (albo klawisze 1–9 i Shift+1–9) i od razu kolejny wpis.
  Nazwę zmienisz w polu u góry. Esc kończy.
- **„> cały dzień”** (v0.57.0): w nagłówku przeglądu dnia, obok „> wszystkie low priority” — jednym kliknięciem
  cały dzień jedzie na jutro; „Cofnij” w powiadomieniu wraca wszystko naraz.

### Wpisy

- **Tryb skupienia** (v0.62.0): przenieś wpis po raz N-ty (domyślnie 10.) — cały ekran pyta o pierwszy, mały krok;
  przez 5 s nie da się uciec, tylko przemyśleć i przepisać nazwę (Enter) albo dopisać kolejne kroki.
- **Jedno zdanie** (szukaj, „/”): „dentysta jutro 14:30 1h #wizyta” tworzy wpis z datą, godziną, długością i tagiem.
- **„!” na początku tytułu** daje tag „ważne” (czerwony „!” w przeglądzie dnia).
- **Prawy przycisk myszy na wpisie**: menu z kolorami, tagami, „Edytuj”, „Usuń”.
- **Pole godziny** (v0.55.0): można wpisać „930”, „9”, „21” i Enter; przy godzinie końca lista pokazuje długość.
- **Deadline** (v0.55.0, v0.56.1): plakietka z liczbą dni od dnia wpisu do deadline'u — przenieś wpis i patrz,
  jak się zmienia; minus = wpis wypada po terminie. Kolor zależy od progu w ustawieniach.
- **Złota pochwała** (v0.63.0): zamknij albo usuń wpis przeniesiony 10+ razy — licznik ↷N się przekreśla
  i jest „W końcu zrobione!”; do tego osiągnięcia „Ruszone z miejsca”, „Koniec odkładania” i ukryty „Feniks”.
- **„wyłącz podpowiedź”** (v0.51.0) przy liczniku ↷: wpis przestaje pytać o „prosty krok” po N przeniesieniach.

### Kalendarz

- **Mały kalendarz**: przeciągnięcie po dniach albo kliknięcie numeru tygodnia pokazuje kilka tygodni naraz.
- **„P”** na wpisie: najbliższa wolna godzina w godzinach produktywności.

### Projekty

- **Strzałki** (v0.53.0): ↗ na karcie epiku rysuje łamaną strzałkę do grafiki; jej koniec można przeciągnąć.
- **Rozmiar grafiki** (v0.54.0): okrągły uchwyt w prawym dolnym rogu grafiki; strzałki zostają na miejscach.
- **Podgląd postępu** (v0.53.0): zamknięcie zadania z epiku w projekcie pokazuje z boku, jak rośnie projekt.
