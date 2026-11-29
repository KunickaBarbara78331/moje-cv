# Moje CV - Podstawy programowania stron internetowych (Vistula, 2026/2027)

| Katalog | Zadanie |
|---|---|
| [zad1](./zad1) | CV w HTML5 - semantyczny HTML, bez CSS i JS |
| [zad2](./zad2) | Stylowanie - osobny `style.css`, Grid + Flexbox, responsywność |
| [zad3](./zad3) | Interaktywność - `script.js`: motyw, zwijanie sekcji, filtr umiejętności |
| [zad4](./zad4) | Dynamiczne CV - dane w `cv.json`, `fetch`, budowanie DOM, ładowanie i obsługa błędu |

Zad4 wymaga serwera HTTP (`file://` blokuje `fetch`):

```bash
python3 -m http.server 8000
xdg-open http://localhost:8000/zad4/
```

Nazwy firm i dane kontaktowe w CV są przykładowe.
