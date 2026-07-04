# MVP-Voting – Frontend (mvp-web)

React-Frontend für das „Player of the Match"-Voting des TuS Traunreut.
Zuschauer stimmen während eines Spiels über den besten Spieler / die beste Spielerin ab;
die Ergebnisse vergangener Spiele sind im Verlauf einsehbar.

Das zugehörige Backend liegt im Repository **mvp-server** (Spring Boot).
Im Produktivbetrieb wird dieses Frontend als statischer Build **vom Backend selbst ausgeliefert**
(kopiert nach `mvp-server/server/src/main/resources/static/`), es gibt also keinen separaten
Frontend-Server.

## Seiten

| Route | Zweck |
|---|---|
| `/` | Spiele des kommenden Wochenendes mit Abstimm-Button |
| `/vote/:matchId` | Abstimmung für ein Spiel (nur während des Spiels möglich) |
| `/history` | Vergangene Spiele mit Voting-Ergebnis, filterbar nach Liga |
| `/admin/leagues` | Ligen anlegen/bearbeiten (Spielplan-URL, Gruppen-ID, Saison) |
| `/admin/scraper` | Übersicht der geplanten Scraper-Tasks |

Die Admin-Seiten sind über das Backend per HTTP Basic Auth geschützt: Beim Aufruf
fragt der Browser nach dem Admin-Login (im Backend über `ADMIN_USERNAME`/`ADMIN_PASSWORD`
konfiguriert). Der Browser hängt die Zugangsdaten danach automatisch an die API-Aufrufe
der Admin-Seiten an — im Frontend-Code ist dafür nichts nötig.

## Technik

- React 18 + TypeScript (Create React App), MUI (Material UI), react-router, axios/fetch
- Voter-Identifikation über ein zufälliges Token im Cookie `voterToken`
  (gesetzt nach Cookie-Einwilligung, siehe `src/components/CookieConsent.tsx`)
- API-Basis-URL über `REACT_APP_API_BASE_URL`:
  - `.env.development` → `http://localhost:8080` (lokales Backend)
  - `.env` (Produktion) → leer, da same-origin vom Backend ausgeliefert

## Entwicklung

```bash
npm install
npm start          # läuft auf http://localhost:3000, erwartet Backend auf :8080
```

Das Backend erlaubt in der Standardkonfiguration CORS-Anfragen von `http://localhost:3000`
(konfigurierbar über die Property `app.cors.allowed-origins` im Backend).

## Produktions-Build & Deployment

```bash
npm run build
```

Anschließend den Inhalt von `build/` in das Backend kopieren:

```
mvp-server/server/src/main/resources/static/
```

Danach das Backend neu bauen und deployen (siehe README im mvp-server-Repository).
