# CLAUDE.md – Webseite Prismatica

Webseite der Band Prismatica (Metal with Soul, Sursee). Statisches HTML/CSS/JS ohne Framework.

## Sprache und Form

- Antworten und Texte auf **Deutsch in Schweizer Schreibweise** (kein «ß»). Anrede: **Du**, der Auftraggeber heisst Pepo.
- Sachlich und knapp, keine Werbesprache.
- **Nichts erfinden.** Belegtes, Annahmen und offene Punkte klar trennen. Lieber nachfragen.
- Bei Gestaltungsfragen gern 2–3 Varianten vorschlagen.

## Regeln für die Seite

- **Auftrittsdaten** (Datum, Uhrzeit, Ort, Adresse, Eintritt) nur aus Pepos Angaben übernehmen, nie ergänzen oder raten.
- **Termine an einer Stelle pflegen:** nur in `index.html`, Abschnitt `id="konzerte"`.
- Nur Bilder, Musik und Videos verwenden, deren Rechte geklärt sind.
- Webseite und Flyer sollen einheitlich wirken: gleiche Farben, Schriften, Logo.
- Auf dem Handy gut lesbar halten. Bilder vor dem Einbinden auf Webgrösse verkleinern.
- Vor jeder Veröffentlichung eine Prüfliste durchgehen: Datum und Wochentag, Schreibweise, Links, Bildrechte.

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Main: Bildwechsel, Über uns, Konzerte, «Buche uns» (nur E-Mail-Adresse, kein Formular) |
| `band.html`, `media.html` | Band-Mitglieder, Songs und Videos |
| `impressum.html`, `datenschutz.html` | Entwürfe mit gelb markierten Platzhaltern (`class="offen"`) |
| `inhalt/medien.js` | Liste der Songs (MP3 in `musik/`) und Videos |
| `js/start.js` | Bildwechsel: Bandfoto 2 s, dann Video ganz; Bild fliegt von rechts ein; Stopp-Knopf friert das Video ein |
| `videos/start-intro.mp4` | Intro-Video (9 s, ohne Ton) als zweites Startbild. Die frühere Bühnenanimation liegt in `..\Archiv` |
| `js/klang.js` | Startseite: `musik/silent-praise.mp3` (33 s, aus `..\..\Videos und Bilder\Silent praise 250325.mp3`) läuft einmal; blockiert der Browser Ton, startet er beim ersten Antippen |
| `js/media.js` | Player und Videos (YouTube lädt erst nach Klick, über youtube-nocookie) |
| `.htaccess` | Adressen `/band` und `/media`, Komprimierung, Zwischenspeicher (nur Apache) |
| `bilder/nebel-grund.png`, `bilder/strahlen.svg`, `bilder/blitz-*.svg` | Hintergrund auf Band und Media (`<body class="strahlen">`), Main ist nur schwarz: dunkler Nebel, feine Linien, kurzes Aufleuchten (nur CSS) |
| `bilder/`, `schriften/` | Webbilder (JPEG/WebP) und Schriften Playfair Display, Source Sans Pro |

## Stand und offene Punkte

- **Veröffentlichung offen:** Bei Hoststar ist Webspace mit PHP vorhanden (`public_html`, Web FTP), die Domain zeigt noch auf den Hoststar-Baukasten. Die Seite braucht kein PHP mehr, GitHub Pages wäre ebenfalls möglich. Das frühere Formularskript liegt in `..\Archiv\kontakt.php`.
- **Impressum und Datenschutz:** verantwortlich Peter Müller, Hosting hosttech. Offen: Aufbewahrungsfrist der Anfragen und Stand-Datum in `datenschutz.html`.
- **Songs:** «Revolution» als 100-s-Ausschnitt (Ausblendung am Ende) in `musik/revolution.mp3`; Original in `..\Bilder\Revolution juni 25.mp3`.
- **Bildrechte** der Fotos und Einverständnis der Abgebildeten (auch Publikum) bestätigen lassen.
