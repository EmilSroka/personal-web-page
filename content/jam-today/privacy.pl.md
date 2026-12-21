<!-- Copied from the Jar repo, docs/legal/privacy-policy.pl.md. Change it there first, then copy. -->

**Data wejścia w życie:** 22 grudnia 2026 · **Wersja:** 1.0

## W skrócie

- Jar trzyma Twoje słoiki, skupienia i ustawienia na telefonie i robi ich kopię zapasową na Twoim własnym koncie, żeby
  przetrwały zmianę telefonu. Tylko Ty możesz ją odczytać.
- Nigdy nie sprzedajemy Twoich danych. Reklamy, jeśli zechcesz którąś obejrzeć, nigdy nie są spersonalizowane, a Jar nie
  przekazuje sieci reklamowej niczego o Tobie.
- Korzystanie z telefonu, nazwy aplikacji, kalendarz i miejsca nigdy nie trafiają do naszej analityki. Analityka jest
  anonimowa: bez profilu i bez powiązania z kontem. Wyłączysz ją w Ustawieniach › Prywatność › „Pomóż ulepszać Jar”.
- Każdą część swoich danych albo całe konto usuniesz w aplikacji, a dla połączonego konta są też
  kroki bez aplikacji na <https://www.emilsroka.pl/pl/jam-today/delete-account>.

## 1. Kim jesteśmy

Administratorem Twoich danych osobowych jest **THE CAPYBARA LABS BY EMIL SROKA**, ul. Ząbkowska 41-54, 03-736 Warszawa,
NIP 1133210263, REGON 545513619 („my”). We wszystkich sprawach z tej polityki pisz na **srokaemil@gmail.com**. Nie
wyznaczyliśmy inspektora ochrony danych; pisz na powyższy adres.

Polityka dotyczy aplikacji Jar (na naszej stronie także „Jam Today”) na iPhone'a, iPada i Androida oraz strony usuwania
konta na naszej stronie internetowej.

## 2. Jak działa Jar, w jednym akapicie

Wszystko, co robisz w Jar, zapisuje się najpierw w bazie danych na telefonie. Przy pierwszym uruchomieniu Jar zakłada Ci
**anonimowe konto** (bez imienia i adresu e-mail) i kopiuje Twoje dane, wiersz po wierszu, na nasz serwer: ta kopia to
**kopia zapasowa**. Jeśli połączysz konto z **Zaloguj się przez Apple** albo **Google**, odzyskasz słoiki na nowym
telefonie, logując się. Kopię może odczytać tylko Twoje konto; nasze wsparcie nie widzi jej zawartości (punkt 3.9). Konto
może zmieniać tylko jeden telefon naraz.

## 3. Co przechowujemy, po co i jak długo

„Na telefonie” znaczy, że dane nie opuszczają urządzenia. „Kopia zapasowa” znaczy, że są też na naszym serwerze
(Supabase, w UE, punkt 6), dostępne tylko dla Twojego konta. „Do usunięcia” znaczy: dopóki nie usuniesz tej rzeczy w
aplikacji albo nie usuniesz konta (punkt 9).

### 3.1 Twoje konto

| Dane                                                                                                                                             | Gdzie                                  | Po co                                                                               | Jak długo                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Losowy identyfikator konta                                                                                                                       | Kopia zapasowa; RevenueCat (punkt 6)   | Oddzielenie Twojej kopii od cudzych                                                 | Do usunięcia konta                                     |
| Po połączeniu z Google: adres e-mail i identyfikator konta Google                                                                                | Nasza usługa logowania (Supabase Auth) | Logowanie i odzyskanie słoików                                                      | Do usunięcia konta                                     |
| Po połączeniu z Apple: identyfikator Apple dla Jar (Jar nie prosi Apple o imię ani e-mail; Apple może mimo to przekazać e-mail, także zastępczy) | Usługa logowania                       | Jak wyżej                                                                           | Do usunięcia konta                                     |
| Zapis logowań: kiedy się logowano oraz adres IP i typ urządzenia zapisane przy logowaniu                                                         | Usługa logowania                       | Bezpieczeństwo: logowanie, wylogowanie starych telefonów, ochrona przed nadużyciami | 90 dni albo do usunięcia konta                         |
| Losowy identyfikator telefonu i jego token bezpieczeństwa (przechowujemy tylko skrót tokenu)                                                     | Telefon i serwer                       | Żeby kopię zmieniał tylko aktywny telefon                                           | Do przeniesienia na inny telefon albo usunięcia konta  |
| Liczniki ostatnich zapytań i zajętego miejsca                                                                                                    | Serwer                                 | Ochrona przed nadużyciami, uczciwe korzystanie                                      | Nadpisywane co godzinę albo co dzień; usuwane z kontem |

Podstawa prawna: umowa z Tobą (art. 6 ust. 1 lit. b RODO) i nasz prawnie uzasadniony interes w bezpieczeństwie (art. 6
ust. 1 lit. f RODO).

### 3.2 To, co tworzysz w Jar (kopia zapasowa)

Wszystko poniżej jest na telefonie i w kopii zapasowej, do usunięcia, żeby mogło wrócić na nowym telefonie. Podstawa
prawna: umowa z Tobą (art. 6 ust. 1 lit. b RODO): kopia zapasowa jest częścią usługi.

- **Skupienia i przerwy:** początek i koniec, planowany i rzeczywisty czas, warzywo, wynik, strefa czasowa, region
  ustawiony w telefonie, zarobione monety.
- **Słoiki, półki i Spiżarnia:** każde warzywo w każdym słoiku, pełne słoiki, przetwory, półki, dekoracje, odznaki, główna
  półka i słowo o pogodzie („pogodnie”, „deszcz”, „śnieg”), które słoik zapamiętał, gdy się zapełnił.
- **O tobie:** imię, które wpisano dla dziergającej postaci, wybrany wygląd, przedział wieku (punkt 10) i, jeśli je
  podasz, **urodziny jako dzień i miesiąc, nigdy rok** (Ustawienia › O tobie pozwalają je zapomnieć).
- **Monety i rzeczy:** każda zarobiona i wydana moneta (historia monet), posiadane rzeczy i prezenty.
- **Muzyka:** zapisane miksy dźwięków i ich nazwy.
- **Ustawienia:** minutnik, dźwięki, powiadomienia, wygląd, przełącznik Miejsc, „Pomóż ulepszać Jar”.
- **Twój czas (retro):** naklejki i ich nazwy, zapisane reguły („zawsze daj tę naklejkę na…”), naklejki na skupieniach,
  odpowiedzi o Twoim dniu, uzupełnione dni i to, jak minął dzień.
- **Kalendarz:** Jar czyta kalendarze **na telefonie**, żeby pokazać wydarzenia obok skupień. **Gdy dasz naklejkę na
  wydarzenie, jego tytuł i godziny trafiają do kopii zapasowej**; wydarzenia bez naklejki nie opuszczają telefonu.
- **Pauzy (blokowanie aplikacji):** nazwa każdej blokady, aplikacje, których dotyczy (na Androidzie nazwy pakietów; na
  iPhonie zapieczętowany token Apple, którego nie możemy odczytać), harmonogram, powód i ćwiczenia; nazwy aplikacji, które
  telefon pokazał Jar; ile razy dziennie wstrzymaną aplikację próbowano otworzyć, przeczekano albo otwarto; kiedy dostano
  dodatkowe minuty; oraz krótkie „po co”, które możesz wpisać przed otwarciem aplikacji.
- **Pytania:** które z okazjonalnych pytań Jar zostały pokazane i jak odpowiedziano (np. „skąd wiesz o Jar”).

### 3.3 Korzystanie z telefonu (Twój czas)

- **Android:** jeśli dasz Jar „Dostęp do danych o użyciu”, Jar czyta, z jakich aplikacji i kiedy korzystano, żeby Twój
  czas mógł pokazać Twój dzień. Każdy odcinek użycia jest zapisany z **kategorią aplikacji**, a osobno z **nazwą i pakietem
  aplikacji**. Oba trafiają do kopii zapasowej, żeby historia przetrwała zmianę telefonu, i są przechowywane, dopóki ich
  nie usuniesz (Ustawienia › Dane › „Usuń dane o używaniu telefonu”) albo nie usuniesz konta. **Poniżej wieku zgody
  cyfrowej (punkt 10) do kopii trafia tylko kategoria**; nazwy aplikacji zostają na telefonie. Jar mówi to jednym zdaniem,
  zanim dasz dostęp.
- **iPhone:** szczegóły Czasu przed ekranem Apple (aplikacje, minuty, podniesienia) są pokazywane tylko w zapieczętowanym
  raporcie Apple. **Jar nigdy ich nie zapisuje i nie opuszczają telefonu.**
- **Krok skupienia na iPhonie:** Jar może dowiedzieć się z Czasu przed ekranem, nie widząc żadnej aplikacji, mniej więcej
  jak długo używano telefonu w czasie skupienia (w krokach 1, 5, 10 albo 20 minut). **Na razie jest to wyłączone.** Po
  włączeniu poniżej wieku zgody cyfrowej zostaje na telefonie, a powyżej do kopii trafia tylko ten jeden krok na skupienie,
  bez nazw aplikacji.

Podstawa prawna: umowa z Tobą (art. 6 ust. 1 lit. b RODO), dla funkcji, którą włączasz uprawnieniem telefonu.

### 3.4 Miejsca i podróże

Miejsca są **wyłączone**, dopóki nie włączysz Ustawienia › Miejsca i telefon się nie zgodzi.

- Przy każdym skupieniu Jar zapisuje **miasto, region i kraj** oraz położenie **zaokrąglone do około 1 km** (2 miejsca po
  przecinku). Dokładne położenie nigdy nie jest zapisywane.
- Dla Podróży Jar zapisuje, **w jakim kraju byłeś(-aś) każdego dnia** (tylko kraj), najwyżej raz na 30 minut, gdy Jar jest
  otwarty, i na początku skupienia. Kraj jest ustalany **na telefonie, bez internetu**.
- Miejsce zapisane dla Pauz trzyma **dokładny środek tylko na telefonie**; w kopii jest on zaokrąglony do ~1 km.
- Nazwy miast pochodzą z wyszukiwarki telefonu (usługi Apple albo Google, która dostaje zaokrąglone położenie).
- **Poniżej wieku zgody cyfrowej miejsca i dni podróży nie trafiają do kopii zapasowej**; zostają na telefonie.
- **Pogoda:** żeby narysować okno Spiżarni, Jar wysyła kwadrat około 10 km (jedno miejsce po przecinku) do Apple
  WeatherKit (iPhone) albo do naszego serwera, który pyta Norweski Instytut Meteorologiczny (MET Norway). Ani my, ani MET
  go nie zapisujemy; MET widzi tylko nasz serwer, nie Ciebie. Zostaje tylko słowo o pogodzie. Poniżej wieku zgody cyfrowej
  Jar nie pyta o pogodę.
- **„Usuń moje miejsca”** (Ustawienia › Miejsca) kasuje miejsce każdego skupienia, każdy dzień podróży i każdy zapisany
  środek, na telefonie i w kopii, i wyłącza Miejsca.

Podstawa prawna: Twoja zgoda (art. 6 ust. 1 lit. a RODO), wyrażona przełącznikiem i uprawnieniem telefonu; wycofasz ją
przełącznikiem.

### 3.5 Zakupy i okres próbny

Zakupy odbywają się przez **App Store** albo **Google Play**; to one są sprzedawcą i obsługują płatność. Nigdy nie widzimy
Twojej karty. **RevenueCat** (punkt 6) sprawdza dla nas zakupy. Przechowujemy: identyfikator transakcji ze sklepu, produkt,
datę, monety, które dała, czy był to okres próbny, zwrot albo test, oraz Twoje okresy Plus. Jeśli zaczniesz bezpłatny
okres próbny Plus, Jar może przypomnieć Ci na telefonie przed jego końcem.

Podstawa prawna: umowa (art. 6 ust. 1 lit. b RODO) i nasz prawnie uzasadniony interes w zapobieganiu oszustwom (art. 6
ust. 1 lit. f RODO). Do usunięcia konta; potem zostają **tylko identyfikatory transakcji, bez niczego, co łączy je z
Tobą**, żeby zakupu z usuniętego konta nie dało się odebrać drugi raz.

### 3.6 Analityka i raporty o błędach

„Pomóż ulepszać Jar” (Ustawienia › Prywatność) decyduje, czy Jar wysyła anonimowe zdarzenia i raporty o błędach.

- **Od 13 lat** jest włączone, dopóki tego nie wyłączysz. **Poniżej 13 lat albo dopóki Jar nie zna Twojego przedziału
  wieku** jest na początku wyłączone.
- Co jest wysyłane: około 15 rodzajów zdarzeń, np. „skupienie rozpoczęte” (tryb, długość), „słoik pełny”, „rzecz kupiona”
  (rodzaj, cena w monetach), „konto połączone” (Apple albo Google). Każde zdarzenie zawiera tylko liczby, tak/nie i stałe
  słowa: **nigdy wolnego tekstu, nazw aplikacji, minut korzystania z telefonu, tytułów z kalendarza ani miejsc.** Raporty
  o błędach zawierają rodzaj błędu i miejsce w kodzie, bez treści komunikatów. Razem z nimi idzie wersja aplikacji i
  systemu oraz identyfikator sesji.
- **Od 13 lat** zdarzenia mają **losowy identyfikator analityczny** zapisany na telefonie. **Poniżej 13 lat albo bez
  przedziału wieku** mają identyfikator, który żyje tylko do zamknięcia Jar, więc nic nie łączy zdarzeń z różnych dni.
- **Nie budujemy profilu**, identyfikator **nigdy nie jest łączony z kontem**, ustalanie położenia po IP jest wyłączone, a
  usługa jest ustawiona tak, by **odrzucać Twój adres IP**.
- **Zdalne przełączniki:** od 13 lat ta sama usługa mówi Jar, które funkcje są włączone (i może przydzielić Cię do grupy
  testującej zmianę wyglądu), także przy wyłączonej analityce; to zapytanie niesie losowy identyfikator i dociera z Twojego
  adresu IP, który jest odrzucany. Poniżej 13 lat albo bez przedziału wieku Jar nie wysyła tego zapytania i używa
  wbudowanych ustawień.
- Przechowuje PostHog (UE) do 1 roku. Usunięcie konta albo usunięcie go z telefonu tworzy nowy losowy identyfikator.

Podstawa prawna: nasz prawnie uzasadniony interes w wiedzy, czy Jar działa i jest używany (art. 6 ust. 1 lit. f RODO),
jako anonimowy pomiar oglądalności; w każdej chwili możesz się sprzeciwić przełącznikiem.

### 3.7 Reklamy za monety

Reklamy pojawiają się tylko, gdy stukniesz „Obejrzyj krótką reklamę” na stronie portfela; to daje 30 monet, do 3 razy
dziennie. W Jar nie ma innych reklam. Wyświetla je **Google AdMob**.

- **Tylko od 13 lat** i tylko wtedy, gdy Jar zna Twój przedział wieku. Poniżej 13 lat tego wiersza nie ma.
- **Każda reklama, dla każdego, jest zamawiana jak dla dziecka:** bez personalizacji, oznaczona jako skierowana do dzieci
  i do osób poniżej wieku zgody, z kategorią dla wszystkich. **Jar nie wysyła AdMob identyfikatora reklamowego** (na
  Androidzie to uprawnienie jest usunięte; na iPhonie Jar nigdy nie prosi o śledzenie), ani Twoich słoików, korzystania z
  telefonu, miejsc czy konta.
- W EOG, Wielkiej Brytanii i Szwajcarii przy pierwszym stuknięciu otwiera się formularz zgody Google, a „Prywatność
  reklam” pod wierszem otwiera go ponownie.
- AdMob dostaje to, co niesie każde zapytanie o reklamę, np. adres IP, typ urządzenia i obejrzaną reklamę, na zasadach
  własnej polityki Google (<https://policies.google.com/technologies/ads>).
- Żeby wypłacić monety, nasz serwer daje telefonowi przed reklamą jednorazowy kod. Po reklamie Google przekazuje naszemu
  serwerowi identyfikator Twojego konta i ten kod; zapisujemy kod (wykorzystany albo nie) i dopisujemy monety do historii.

Podstawa prawna: nasz prawnie uzasadniony interes w finansowaniu darmowej aplikacji dobrowolnymi reklamami (art. 6 ust.
1 lit. f RODO) i Twoja zgoda tam, gdzie pyta o nią formularz Google (art. 6 ust. 1 lit. a RODO).

### 3.8 Aktualizacje aplikacji

Jar pobiera aktualizacje swojego kodu przez **Expo** (EAS Update). Expo dostaje Twój adres IP, wersję aplikacji i
platformę, jak każdy serwer pobierania. Podstawa prawna: prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).

### 3.9 Wsparcie i ochrona przed nadużyciami

- **Kod pomocy** (Ustawienia › Dane) to pierwsze 8 znaków identyfikatora konta. Podanie go nam pozwala znaleźć Twoje
  konto; nikomu nie daje nad nim władzy.
- Nasze wsparcie widzi **tylko liczby** (ile słoików, skupień, monet) i historię monet. **Nigdy nie widzi korzystania z
  telefonu, nazw aplikacji, Pauz, miejsc, kalendarza ani retro.** Każde działanie wsparcia (dodanie monet albo rzeczy) jest
  zapisywane: kto, kiedy, dla którego konta i dlaczego. Po usunięciu konta zapis zostaje, ale przestaje wskazywać konto.
- Nasz serwer śledzi sumy (np. liczbę nowych kont na godzinę), żeby wykryć nadużycia; nie ma w nich danych osobowych.
  Jeśli zaczną się nadużycia, możemy włączyć **Cloudflare Turnstile**, sprawdzenie, czy jesteś człowiekiem, przy
  zakładaniu konta.

Podstawa prawna: prawnie uzasadniony interes we wsparciu i bezpieczeństwie (art. 6 ust. 1 lit. f RODO).

### 3.10 Tylko na telefonie

- Dokładny środek zapisanego miejsca Pauz; ostatnia odpowiedź o pogodzie; które ekrany już widziano.
- Powiadomienia są planowane na telefonie; nie używamy tokenów powiadomień push.
- Widżety, aktywność na żywo i powiadomienie na żywo czytają dane z telefonu.
- Czujnik ruchu (przechylanie słoika) i wibracje działają tylko na telefonie.

## 4. Czego nigdy nie robimy

- Nie sprzedajemy ani nie wynajmujemy Twoich danych i nie używamy kopii zapasowej do reklam ani profilowania.
- Nie wysyłamy identyfikatora reklamowego i nie personalizujemy reklam.
- Nie łączymy identyfikatora analitycznego z kontem.
- Nie zapisujemy roku urodzenia ani szczegółów Czasu przed ekranem z iPhone'a.
- Nie pokazujemy wsparciu korzystania z telefonu, nazw aplikacji, miejsc ani retro.

## 5. Uprawnienia, o które prosi Jar

| Uprawnienie                                                | Po co                                                                                                                                 | Jeśli odmówisz                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Powiadomienia                                              | „Twoje warzywo gotowe”, przypomnienia o przerwie, opcjonalne przypomnienia dzienne i wieczorne, przypomnienie o końcu okresu próbnego | Jar działa; nie odezwie się                       |
| Lokalizacja („Podczas używania”)                           | Miejsca i Podróże (3.4)                                                                                                               | Bez miejsc i dni podróży                          |
| Kalendarz (odczyt)                                         | Wydarzenia obok skupień (3.2)                                                                                                         | Twój czas działa bez wydarzeń                     |
| Android: Dostęp do danych o użyciu                         | Korzystanie z telefonu w Twoim czasie i Pauzy (3.3)                                                                                   | Bez danych o telefonie; Pauzy nie widzą aplikacji |
| Android: „Wyświetlanie nad innymi aplikacjami”             | Karta Pauz nad zablokowaną aplikacją                                                                                                  | Pauzy nie pokażą karty                            |
| Android: Ułatwienia dostępu („Szybsze pauzy”, opcjonalnie) | Szybciej zauważa zablokowaną aplikację. Czyta tylko, która aplikacja jest na wierzchu; nie czyta ekranu ani tego, co piszesz          | Pauzy działają, trochę później                    |
| iPhone: Czas przed ekranem (Family Controls)               | Pauzy i zapieczętowany raport (3.3)                                                                                                   | Bez Pauz; bez danych o telefonie                  |
| Ruch                                                       | Przechylanie słoika                                                                                                                   | Słoik stoi w miejscu                              |

## 6. Kto przetwarza dane w naszym imieniu

Te firmy przetwarzają dane w naszym imieniu, na podstawie umów powierzenia, tylko po to, by świadczyć swoją usługę:

| Firma                                  | Usługa                                            | Dane                                                               | Miejsce        |
| -------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------ | -------------- |
| Supabase Inc. (na AWS)                 | Baza danych, logowanie, funkcje serwera           | Kopia zapasowa, konto, zapis zakupów                               | UE (Frankfurt) |
| PostHog Inc.                           | Analityka, raporty o błędach, zdalne przełączniki | 3.6                                                                | UE (Frankfurt) |
| RevenueCat Inc.                        | Sprawdzanie zakupów i subskrypcji                 | Identyfikator konta, historia zakupów, dane urządzenia i aplikacji | USA            |
| 650 Industries Inc. (Expo)             | Aktualizacje aplikacji                            | 3.8                                                                | USA            |
| Cloudflare Inc. (tylko jeśli włączone) | Sprawdzenie Turnstile                             | Adres IP, sygnały przeglądarki                                     | Cały świat     |

**Google (AdMob)** wyświetla reklamy za monety (3.7) jako niezależny administrator, na zasadach własnej polityki. Inne
niezależne usługi, z których korzystasz razem z Jar, na ich własnych zasadach: **Apple** (App Store, Zaloguj się przez
Apple, WeatherKit, Czas przed ekranem, wyszukiwanie miejsc), **Google** (Google Play, logowanie Google, wyszukiwanie
miejsc) i **MET Norway** (pogoda; dostaje od naszego serwera tylko kwadrat ~10 km).

**Przekazywanie poza EOG** (RevenueCat, Expo, Cloudflare i amerykańskie spółki matki) opiera się na programie EU-US Data
Privacy Framework, jeśli firma ma certyfikat, a w pozostałych przypadkach na standardowych klauzulach umownych Komisji
Europejskiej.

## 7. Jak długo przechowujemy dane

- **Kopia zapasowa** jest przechowywana, dopóki istnieje konto, żeby mogła wrócić na nowym telefonie. To, co usuniesz w
  aplikacji, znika z kopii; zostaje pusty znacznik (identyfikator i data), żeby Twój drugi telefon dowiedział się o
  usunięciu.
- **Nieużywane konta** nie są dziś usuwane automatycznie, bo konto anonimowe nie ma innej drogi powrotu do słoików. Jeśli
  przestajesz używać Jar, najpierw usuń konto w aplikacji albo napisz do nas z kodem pomocy.
- **Zapis logowań:** 90 dni. **Liczniki zapytań:** godzina albo dzień. **Logi serwera:** kilka dni.
- **Analityka:** do 1 roku.
- **Po usunięciu konta zostaje tylko:** anonimowy znacznik, że konto istniało i kiedy je usunięto (bez identyfikatora,
  e-maila, urządzenia i treści); identyfikatory transakcji ze sklepu bez niczego, co łączy je z osobą; oraz zapis działań
  wsparcia, który przestaje wskazywać konto.

## 8. Bezpieczeństwo

Do kopii zapasowej prowadzi tylko logowanie Twojego konta, a baza odrzuca każdy odczyt cudzych wierszy. Zmieniać ją może
tylko Twój aktywny telefon, tokenem trzymanym w bezpiecznym magazynie telefonu. Dane są przesyłane szyfrowanym
połączeniem (HTTPS). Narzędzia wsparcia wymagają logowania dwuskładnikowego, a każde działanie jest zapisywane. Żaden
system nie jest w pełni bezpieczny; jeśli naruszenie zagrozi Twoim prawom, powiadomimy Ciebie i organ nadzorczy, jak
wymaga prawo.

## 9. Usuwanie danych

| Co                                                                                       | Jak                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Miejsca, dni podróży, zapisane środki miejsc                                             | Ustawienia › Miejsca › „Usuń moje miejsca”: telefon i kopia, od razu                                                                                                                                                                                                                             |
| Korzystanie z telefonu i nazwy aplikacji (Android)                                       | Ustawienia › Dane › „Usuń dane o używaniu telefonu”: telefon i kopia, od razu                                                                                                                                                                                                                    |
| Odpowiedzi retro, uzupełnione dni, nastroje, reguły naklejek, tytuły wydarzeń z naklejką | Ustawienia › Dane › „Zapomnij moje retro”: telefon i kopia, od razu                                                                                                                                                                                                                              |
| Urodziny                                                                                 | Ustawienia › O tobie                                                                                                                                                                                                                                                                             |
| Naklejki, miksy, blokady                                                                 | Usuń je w aplikacji: telefon i kopia                                                                                                                                                                                                                                                             |
| Analityka                                                                                | Ustawienia › Prywatność › „Pomóż ulepszać Jar” wyłączone: zatrzymuje nowe zdarzenia; dawne są anonimowe i wygasają (7)                                                                                                                                                                           |
| **Wszystko: konto anonimowe** (niepołączone)                                             | Ustawienia › Kopia zapasowa › „Usuń moje konto”: telefon i kopia znikają **od razu**, a zapis zakupów w RevenueCat **w ciągu kilku dni**. Nie da się tego cofnąć. Konto anonimowe można usunąć tylko w aplikacji, bo nic innego nie potwierdzi, że jest Twoje                                    |
| **Wszystko: konto połączone** (Apple albo Google)                                        | Ustawienia › Kopia zapasowa › „Usuń moje konto” albo bez aplikacji według kroków z <https://www.emilsroka.pl/pl/jam-today/delete-account>. Konto jest usuwane po **30 dniach**, a zapis zakupów w RevenueCat w ciągu kilku dni później; ponowne zalogowanie przed tym terminem anuluje usunięcie |
| Tylko ten telefon                                                                        | Ustawienia › Kopia zapasowa › „Usuń z tego telefonu” (konta połączone): opróżnia telefon, zostawia kopię                                                                                                                                                                                         |

Odinstalowanie Jar usuwa dane z telefonu, ale **nie** kopię zapasową. Zakupy zostają w Apple albo Google, więc „Przywróć
zakupy” działa także na nowym koncie. Usunięcie konta nie anuluje subskrypcji Plus: anuluj ją w sklepie.

## 10. Dzieci

Z Jar mogą korzystać dzieci i nastolatki. Jar nigdy nie sprzedaje ich danych, nigdy nie personalizuje reklam i nie
pokazuje reklam poniżej 13 lat.

- **Przedział wieku:** Jar pyta o niego przez sygnały wieku Apple albo Google Play, albo kołem z rokiem urodzenia.
  **Zapisywany jest tylko przedział (poniżej 13, 13–15, 16–17, dorosły) i data jego ustawienia; rok jest od razu
  odrzucany.** Jar pyta ponownie raz w roku, aż do „dorosły”.
- **Dopóki Jar nie zna Twojego przedziału wieku, traktuje Cię jak osobę poniżej 13 lat.**
- **Poniżej wieku zgody cyfrowej w kraju Twojego sklepu** (16 lat w Polsce i Niemczech, od 13 do 16 w innych krajach UE,
  13 w Wielkiej Brytanii i USA; 16, jeśli nieznany): nazwy aplikacji, miejsca i dni podróży **nie trafiają do kopii
  zapasowej** (zostają na telefonie), Jar nie pyta o pogodę, a pakiety monet są ukryte.
- **Poniżej 13 lat:** brak reklam, „Pomóż ulepszać Jar” jest na początku wyłączone, a analityka nigdy nie trzyma trwałego
  identyfikatora (3.6).
- Rodzic albo opiekun może napisać na srokaemil@gmail.com, żeby zapytać, co przechowujemy o dziecku, albo to usunąć.

## 11. Twoje prawa

Na podstawie RODO możesz żądać: **dostępu** do danych i ich kopii (art. 15); **sprostowania** (art. 16); **usunięcia**
(art. 17); **ograniczenia** przetwarzania (art. 18); **otrzymania ich w pliku do odczytu maszynowego** (art. 20); możesz
też **wnieść sprzeciw** wobec przetwarzania opartego na naszym prawnie uzasadnionym interesie, w tym analityki (art. 21).
Tam, gdzie opieramy się na zgodzie (miejsca, formularz reklam Google), możesz ją w każdej chwili wycofać, bez wpływu na
to, co zrobiono wcześniej.

Żeby dostać kopię swojej kopii zapasowej, napisz na srokaemil@gmail.com i podaj **kod pomocy** (Ustawienia › Dane).
Odpowiemy w ciągu miesiąca, z plikiem JSON. Ponieważ Jar nie zna adresu e-mail kont anonimowych, możemy poprosić o
potwierdzenie żądania z poziomu aplikacji.

Możesz złożyć skargę do polskiego organu nadzorczego, **Prezesa Urzędu Ochrony Danych Osobowych (UODO)**, ul. Stawki 2,
00-193 Warszawa, <https://uodo.gov.pl>, albo do organu w kraju, w którym mieszkasz.

## 12. Zmiany

Jeśli zmienimy tę politykę, zaktualizujemy datę powyżej, a o każdej zmianie, która dotyczy tego, co przechowujemy albo
kto to widzi, powiemy w aplikacji, zanim zacznie obowiązywać.
