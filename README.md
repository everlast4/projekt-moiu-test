Zespół 28 – Studencka konferencja naukowa

Aplikacja webowa wspierająca uczestników i prelegentów studenckiej konferencji naukowej w przeglądaniu programu, układaniu własnego harmonogramu oraz rejestracji udziału.

Skład zespołu

Konrad Ciuła- nr albumu: 177952
Filip Leśnik– nr albumu: 178701

Grupa laboratoryjna: 1,2

Opis projektu 

Użytkownik i cel: Student lub młody naukowiec (słuchacz albo prelegent), który chce szybko przejrzeć program z podziałem na dni i sesje tematyczne, zapisać wybrane wystąpienia do własnego planu dnia oraz zarejestrować udział lub zgłosić referat.

Model nawigacji: Oś i szprychy (Hub and Spoke) – ekran główny (Start) prowadzi do niezależnych ścieżek (Program, Mój harmonogram, Rejestracja), a z każdego widoku możliwy jest bezpośredni powrót na start.

Planowane wzorce projektowe:

Wybór Dwupanelowy na widoku programu,

Zakładki modułowe dla dni konferencji,

Karty z elementem akcji na liście referatów i w harmonogramie,

Etykiety nad polami i wartości domyślne w formularzu rejestracji,

Walidacja w czasie rzeczywistym z komunikatami pod polami,

Zlinearyzowany układ jednokolumnowy na awąskich ekranach.

## Etap K2

Ekrany:
- `index.html` - start
- `program.html` - lista referatów
- `referat.html?id=1` - szczegóły referatu
- `harmonogram.html` - mój harmonogram (na razie pusty)
- `rejestracja.html` - formularz

Wspólne style są w `style.css`, nagłówek i stopka w `layout.js`.
Dane referatów są w `referaty.json`, zdjęcia prelegentów to pliki `1.svg`–`15.svg`.

Strona wczytuje dane przez fetch, więc trzeba ją otwierać przez serwer (np. GitHub Pages), a nie dwuklikiem.
