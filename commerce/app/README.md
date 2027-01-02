# AETERNUS Direktvertrieb: privater Testbetrieb

Stand 07.10.2026. Der Auftrag ist, Shop, Verwaltung und Abwicklung zu bauen, ohne Live-Verkauf. Dies ist ein ausführbarer Teststand, noch keine Verkaufsfreigabe.

## Start auf diesem Rechner

Im Website-Auscheck `C:\_CB\aeternus-shop-20261007`:

```powershell
npm run shop:preview
```

Shop: http://127.0.0.1:8093/shop/ · Verwaltung: http://127.0.0.1:8093/admin/
Die lokale Verwaltung erhält einen bei jedem Serverstart neu erzeugten Zugang; auf „Anmelden“ klicken. Der Server hört ausschließlich auf 127.0.0.1 und prüft den Host. Testdaten: `%LOCALAPPDATA%\AETERNUS\commerce-preview\test-orders.sqlite`, außerhalb Git. Es dürfen ausschließlich fiktive Testdaten verwendet werden.

## Was funktioniert

- Deutscher und englischer Shop, Suche, Filter, Warenkorb, Versandadresse, Kostenangebot mit Ablaufzeit und Bestellzugang.
- 79 gedruckte Varianten aus dem vorhandenen Website-Katalog (52 DE / 27 EN). Importierte Metadaten sind keine bestätigte Lieferbarkeit. Edgar-Huntly-Pilot-ISBNs wurden zusätzlich mit dem Buchregister abgeglichen.
- Persistente Bestellungen, Statusjournal, Zahlungsabgleich, Verwaltung, Datenexport, Teil-/Vollerstattung, Widerruf und Nachrichten-Outbox.
- Serverseitige Mengen-/Betragsprüfung, signierter Stripe-Webhook, doppelte Ereignisse und parallele Druckanforderungen berücksichtigt.
- Lulu-Sandbox-Adapter: OAuth, Versandoptionen, Vollkosten, Druckauftrag und Statusabfrage; Stripe-Testadapter: Checkout und Erstattung. Lulu-OAuth, Versandoptionen, Kosten und PB-/HC-Umschlagmaße sowie Stripe-API, Checkout, Zahlung, signierte lokale Webhook-Zustellung und Erstattung sind mit den Anbieterzugängen geprüft. Lulu-Druckaufträge und Webhook-Zustellung zur späteren Cloud-Umgebung fehlen noch.
- Nachgelagerte Queue: `npm run shop:process` bearbeitet maximal zehn bestätigte Bestellungen bzw. deren Druckstände. Ungewisse Übertragungen bleiben zur Klärung stehen. Im Cloud-Worker ist derselbe Ablauf vorbereitet, ohne aktivierten Zeitplan.
- `npm run shop:backup` erzeugt eine konsistente SQLite-Sicherung im privaten Datenordner; Sicherung testweise wiederhergestellt und geprüft. Keine automatische Löschung oder Überschreibung.

Die angezeigten 24,90 / 34,90 und Versand 6,50 sind **frei gewählte Testbeträge** je dargestellter Währung, keine Umrechnung und keine genehmigten Verkaufspreise. Druckkosten und Zahlungsbestätigungen werden im lokalen Modus simuliert. Kundenmails werden ausschließlich als lesbare Entwürfe in der Outbox gespeichert. Bei Zahlungsbestätigung entsteht genau ein maschinenlesbarer Rechnungsentwurf mit Positionen und Testnummer; echter Rechnungsversand und echter Mailversand sind noch gesperrt.

## Website-Einbindung

`AETERNUS_SHOP_PREVIEW=1` zeigt im lokalen DE-/EN-Website-Bau einen Link zum Testshop. Ohne diesen Schalter wird kein Link ergänzt; im Produktionsmodus ist der Link immer gesperrt. Der Shop ist ein eigener Dienst, nicht ein statisches Eleventy-Checkout. Die vorhandenen Handelslinks und Shopify-Entwürfe bleiben erhalten.

## Anbieterwechsel / Sandbox

Die Anwendung trennt Katalog, Bestellzustand und Anbieteradapter. `MODE=sandbox` erlaubt ausschließlich Stripe-Testschlüssel und `api.sandbox.lulu.com`. `MODE=production` und Live-Schlüssel sind im Code gesperrt. Simulation wird bei öffentlichen Hostnamen verweigert.

Secrets gehören in Prozessvariablen oder einen Secret Store, niemals ins Repository. Konfigurationsbedarf steht in `env.example`. Lulu und das separate Sandbox-Konto `kontakt@aeternus-verlag.de` sind am 07.10. angemeldet und geprüft. Der ausdrücklich freigegebene Sandbox-Client liegt im Windows-Anmeldetresor unter `AETERNUS/Lulu/Sandbox`. Lokaler Sandbox-Server und Queue lesen ihn über einen privaten Prozesskanal; die Simulation liest keine Zugangsdaten. Auf einem anderen Rechner oder im Cloud-Worker muss ein eigener Secret Store konfiguriert werden.

`node commerce/app/verify-lulu.mjs` prüft ausschließlich Anmeldung, Versandoptionen und Kosten mit einem Dokumentationsprodukt und einer öffentlichen US-Adresse. Beleg: `evidence/lulu-sandbox-verification.json`. Ergebnis: 10,10 EUR für dieses Testbeispiel, kein Verkaufspreis. Die Kostenberechnung lieferte bei angeforderten USD die Kontowährung EUR; der Adapter sperrt diesen Währungskonflikt. Angebote in USD/GBP/CAD/AUD benötigen deshalb erst eine geprüfte Kalkulations- und Währungsstrategie. Keine Kontowährung wurde geändert und kein Druckauftrag erzeugt.

Vor echten Sandbox-Bestellungen müssen Artikel ausdrücklich freigegeben und mit gültigen Druckdatei-URLs plus SHA-256, Landespreisen und geprüfter Kalkulation versehen sein. Die vorhandenen Kandidaten-Paketcodes sind nicht als Lulu-validierte Profile bestätigt. Aktuelle Lulu-Vollkosten müssen zur Angebotswährung passen. Lieferland und Steuer-/Zahlungskosten werden nicht geraten; fehlende Regeln blockieren.

## Betrieb und Fehlerbehandlung

Maschinelle Betriebsbefehle:

- `npm run shop:readiness`: schreibt `evidence/launch-preflight.json` mit Produktbefunden, Zuständigkeiten und SHA-256 des technischen Stands. Rückgabe 0 bedeutet nur, dass der Bericht erzeugt wurde; `sales_ready` bleibt false.
- `npm run shop:preflight`: dieselbe Prüfung als Sperrprüfung; Rückgabe 2 solange Startvoraussetzungen fehlen. Der aktuelle Code enthält keinen freigegebenen Produktionsmodus.
- `npm run shop:monitor`: öffnet die lokale Testdatenbank ausschließlich lesend, prüft Integrität und meldet unklare Druck-/Erstattungsvorgänge, unbezahlte Lulu-Aufträge, alte Zahlungen und Druckverzögerungen. Rückgabe 2 erfordert Klärung. Ausgabe enthält keine Kundenadressen oder E-Mail-Adressen.
- `npm run shop:verify-stripe`: prüft mit einem außerhalb Git bereitgestellten `sk_test_` nur die Stripe-Konto-Verbindung. Es erzeugt keinen Checkout und keine Zahlung. Kontoidentität erscheint nur als SHA-256 im Beleg; eine erfolgreiche Testverbindung beweist keine Live-Aktivierung.

`release-plan.json` enthält die noch offenen Startvoraussetzungen; Edgar Huntly PB/HC sind lediglich bisherige Pilotkandidaten, keine genehmigte Startauswahl. `stripe-setup.json` enthält die technische Kontoeinrichtung und Abnahmefälle. Die AETERNUS-Sandbox ist am 07.10.2026 eingerichtet, mit Deutschland, Verlagswebsite und einmaligen Buchverkäufen. Stripe Checkout ist ausgewählt. Der ausdrücklich freigegebene vorhandene Testschlüssel liegt im Windows-Tresor `AETERNUS/Stripe/Sandbox`; lokale Sandbox-Befehle laden ihn über einen privaten Prozesskanal. Die Simulation lädt keine Zugangsdaten. Käufer benötigen kein eigenes Stripe-Konto. E-Mail-Bestätigung, Unternehmensprüfung und Live-Aktivierung sind weiter offen.

Anbieterprüfung: `verify-stripe-checkout.mjs` erstellt ausschließlich eine separate fiktive Sandbox-Session über 1,00 EUR, keinen freigegebenen Buchverkauf. Die private Session-URL liegt außerhalb Git. `verify-stripe-payment.mjs <private-fixture.json>` liest den Zahlungsstand authentifiziert; `--refund` ist ausschließlich für die ausdrücklich autorisierte Testerstattung vorgesehen und verwendet einen stabilen Idempotenzschlüssel. Zahlung und Vollerstattung wurden am 07.10. erfolgreich mit der offiziellen Stripe-Testkarte geprüft. Belege: `evidence/stripe-sandbox-verification.json`, `evidence/stripe-checkout-verification.json`. Diese isolierte Anbieterprüfung beweist weder die echte Webhook-Zustellung noch einen vollständigen Shop-Lulu-Ablauf.

`node commerce/app/verify-webhook.mjs --authorized-test` führt einen ausdrücklich autorisierten, separaten Sandbox-Integrationstest durch. Das offizielle Stripe CLI 1.53.0 wird lokal gestartet; Schlüssel und temporäres Signaturgeheimnis bleiben im Prozess. Der Server bindet nur an 127.0.0.1:8094 und nimmt ausschließlich Stripe-Webhooks entgegen. Eine fiktive 1-EUR-Bestellung liegt in einer eigenen SQLite-Datei außerhalb Git. Am 07.10. kamen die echten Stripe-Ereignisse über die CLI an: Signatur bestanden, Status PAID, genau ein Rechnungs-/Nachrichtenentwurf, Wiederholung ignoriert, Drucksperre bestanden, vollständige Erstattung und REFUNDED. Danach wurden Listener und Server beendet. Beleg: `evidence/stripe-webhook-verification.json`. Das ist eine lokale Zustellprüfung, keine Cloud-Abnahme und kein Buchverkauf. Für eine Wiederholung braucht das CLI dieselbe Installation oder `STRIPE_CLI_PATH`.

`node commerce/app/prepare-lulu.mjs` fragt ausschließlich Umschlagmaße für die Pilotkandidaten ab. Bei den bisherigen 316-Seiten-Spezifikationen: PB 938 × 666 pt, HC 1062 × 774 pt. Beleg: `evidence/lulu-product-preparation.json`. Keine PDF-Datei wird übertragen. Nach endgültiger Seitenzahl erneut messen; Maße ersetzen weder Datei-Validierung noch Muster- oder Produktfreigabe. Vor jeder echten Sandbox-Druckübergabe werden aktuelle Katalogfreigabe und Dateihashes erneut mit der Bestellung verglichen. Integrationsfixtures bleiben grundsätzlich druckgesperrt.

Stripe nimmt Kundenzahlungen entgegen; Lulu muss separat für Druck und Versand bezahlt werden. Vor automatischem Betrieb sind eine Zahlungsmethode und automatische Zahlungen im Lulu-Produktionsportal einzurichten und nachzuweisen. Keine Kontozahlung wurde eingerichtet. [Stripe-Kontoaktivierung](https://docs.stripe.com/get-started/account/set-up) · [Lulu-Zahlungseinrichtung](https://help.api.lulu.com/en/support/solutions/articles/64000311553-how-do-i-set-up-scheduled-batch-payments-).

1. `QUOTED → PAYMENT_PENDING → PAID`: nur bestätigte, betrags- und währungsgleiche Testzahlungen werden übernommen. Ein fehlgeschlagener Stripe-Checkout kann mit demselben Idempotenzschlüssel erneut abgefragt werden.
2. `PAID → SUBMITTING → PRINT_SUBMITTED`: Ein unklarer Lulu-Ausgang wird `SUBMISSION_UNKNOWN`. Kein automatisches Wiederholen. Vorhandene Lulu-Job-ID in der Verwaltung zuordnen; deren `external_id` muss zur Bestellung passen. `SUBMITTING` nach einem Prozessabbruch ebenfalls klären.
3. Lulu-Statusabfrage führt vorwärts zu `IN_PRODUCTION` / `SHIPPED`. Rückwärts laufende Antworten werden ignoriert. Ablehnung, Stornierung und unbekannte Zustände erzeugen einen Prüfvermerk. Versand ist kein Zustellnachweis.
4. Widerrufe speichern Eingang und Bestätigung; sie sperren einen noch nicht gestarteten Druck. Bereits gestartete Produktion muss anhand des Lulu-Stands manuell geklärt werden.
5. Erstattung vor Produktionsbeginn: Betrag wird vor der Anfrage reserviert. Unklare/pending Erstattungen werden nicht als abgeschlossen ausgegeben. Im Stripe-Dashboard abgleichen, ehe ein neuer Vorgang eröffnet wird. Rückabwicklung nach Druckbeginn bleibt manuell.
6. Nachrichten in der Verwaltung prüfen; bis zur Absender-/Textfreigabe erfolgt kein Versand. Ein formaler Rechnungsprozess mit Nummernkreis, Steuerpositionen, Gutschriften, Aufbewahrung und Buchhaltungsübergabe ist vor Livebetrieb separat fertigzustellen.

## Privater Cloud-Testbetrieb

Der Testshop läuft unter `https://sandbox-shop.aeternuspublishing.com`, ausschließlich für `kontakt@aeternus-verlag.de`. Access prüft die Anmeldung; der Worker prüft zusätzlich JWT-Signatur, Issuer, Audience, Zeit und Betreiberpostfach. Anonyme Shop-/Verwaltungsaufrufe führen zur Access-Anmeldung. `workers_dev=false`, Vorschau-URLs ausgeschaltet. Authentifizierter Katalog, Verwaltung mit zusätzlichem Tresor-Zugang und D1-Zugriff sind geprüft. Nicht freigegebene Ausgaben haben keine Preise oder aktiven Bestellschaltflächen.

Die fünf Sandbox-Secrets liegen im Cloudflare-Secret-Store. Keine Schlüsselwerte stehen in Dateien oder Git. Der Verwaltungszugang liegt zusätzlich im Windows-Tresor `AETERNUS/Shop/SandboxAdmin`. `provision-secrets.mjs --authorized-cloud-transfer` liest private Prozesskanäle und unterdrückt Anbieter-Ausgaben. Der eigene Stripe-Webhook verwendet `/api/webhooks/stripe`: Cloudflare Access lässt diesen Pfad durch, der Worker authentifiziert POST-Anfragen anhand der Stripe-Signatur. Unterpfade bleiben durch die JWT-Prüfung geschützt. Signierte Transportprobe erfolgreich, gefälschte Signatur HTTP 401. `provision-cloud-webhook.mjs` verhindert eine spätere erneute Anlage außerhalb des Idempotenzfensters.

Der vollständige Cloud-Ablauf wurde mit einer fiktiven, nicht druckbaren 1-EUR-Testbestellung geprüft: Stripe Checkout → echter Webhook → D1 `PAID` → genau ein Rechnungs-/Nachrichtenentwurf → Druckversuch HTTP 409 → vollständige Testerstattung über die Cloud-Verwaltung → `REFUNDED`. Die Testbestellung bleibt als Dokumentation erhalten. Kein Buch wurde dafür freigegeben, kein Lulu-Auftrag erstellt und keine E-Mail versendet. Beleg: `evidence/cloud-checkout-verification.json`. `verify-cloud-checkout.mjs --authorized-test` erzeugt eine neue fiktive Testbestellung; nach einem Abbruch erst den vorhandenen Vorgang prüfen.

`npm run shop:cloud-backup` exportiert die D1-Datenbank in eine neue private SQL-Datei und stellt sie in einer neuen lokalen SQLite-Datei wieder her. Die letzte Prüfung ergab Integrität `ok`, fünf Anwendungstabellen und eine erstattete Testbestellung; SQL-Hash und Prüfresultat stehen in `evidence/cloud-backup-verification.json`. Temporäre signierte Download-URLs werden unterdrückt. `verify-cloud-restore.mjs --authorized-cloud-test` prüft den Hash und stellt das Backup ausschließlich in einer neu angelegten Cloud-Datenbank wieder her. Diese Probe ist ebenfalls bestanden; die separate Recovery-Datenbank bleibt als Beleg erhalten (`evidence/cloud-restore-verification.json`). Kein Lasttest mit echten Bestelldaten. Keine vorhandene Datenbank wird überschrieben.

## Offene Abnahmen

Zero Trust Free ist aktiv; der abgeschlossene Vertrags-/Abrechnungsschritt wurde im Dashboard beobachtet, keine Checkbox durch den Agenten bestätigt. Das Dashboard zeigt 0 USD/Monat Grundgebühr mit möglicher Abrechnung oberhalb der Gratisgrenzen. Die technische Cloud- und Sandbox-Schlüsselfreigabe ist vorhanden. Druckprodukte, Live-Konten und operative Abnahmen bleiben offen.

Die maschinenlesbare Liste steht in `readiness.json` und in der Verwaltung: Anmeldung und Testschlüssel, Lulu-Druckprüfung und Muster PB/HC, Differenzierungsdossier, Landespreise/Margen, Steuer-/Rechtstexte, Kundenkommunikation, Rechnungs-/Buchhaltungsprozess, privates Hosting und Live-Freigabe. Keine dieser Abnahmen wird durch einen erfolgreichen technischen Test ersetzt.

## Prüfung

```powershell
npm run shop:check
npm run shop:test
npm run shop:check-website
npm run shop:build
wrangler deploy --dry-run --config commerce/app/wrangler.jsonc
```

Der vorhandene internationale Website-Check enthält ältere Katalog-/DE-HTML-Snapshotwerte und schlägt bereits auf dem unveränderten Basisstand fehl. Zusätzlich fehlt auf der bestehenden EN-Atlas-Vorschau der noindex-Marker. Diese Befunde bleiben dokumentiert; keine Snapshotwerte wurden zur Erzeugung eines grünen Tests aktualisiert. Das neue Commerce-Laufzeitsystem verwendet ausschließlich Node-/Web-Standardbibliotheken; es erhält keine Eleventy-Abhängigkeiten. Der vorhandene Website-Build hat beim npm-Audit 12 transitive/direkte Entwicklungsbefunde (5 moderate, 7 high). Kein pauschales `audit fix --force` ausgeführt.

Offizielle Schnittstellen: [Lulu OpenAPI](https://api.lulu.com/api-docs/openapi-specs/openapi_public.yml), [Stripe Checkout](https://docs.stripe.com/api/checkout/sessions/create), [Stripe Webhooks](https://docs.stripe.com/webhooks/signature), [Stripe Refunds](https://docs.stripe.com/refunds), [Cloudflare Access JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/).

## Verkaufsmodus (MODE=production), Stand 07.12.2026

Verlegerwort 07.12.: „baue den Verkaufsmodus jetzt“ (`decision_direktshop_telefon_verkaufsmodus_bauen_20261207`). Gebaut ist er; **verkauft wird erst, wenn der Verleger einen Markt öffnet.**

- **Konfiguration:** `wrangler.production.jsonc`. Eigener Worker `aeternus-commerce`, eigene D1-Datenbank, Adresse `shop.aeternuspublishing.com`. Schlüssel nur über `wrangler secret put`.
- **Sperren:**
  - Der Worker antwortet erst mit `PRODUCTION_DEPLOYMENT_VERIFIED=true`.
  - Bestellungen nimmt er nur aus Ländern in `LIVE_COUNTRIES` an (leer = keine).
  - Weitere Voraussetzungen: `MAIL_READY=true`, `TAX_POLICY_APPROVED=true`, `PAYMENT_FEE_BPS` und ein vollständiger Ländereintrag ohne Befund (siehe „Länder“).
  - Ohne Verkäuferstammdaten und Rechtslinks startet der Dienst nicht.
- **Schlüssel:** In der Produktion gelten nur Live-Schlüssel (`rk_live_`/`sk_live_`) und `api.lulu.com`; Live-Sitzungen (`cs_live_`), `livemode=true` an Zahlung und Webhook. Test und Live mischen sich nie.
- **Währung:** Lulu rechnet in Kontowährung EUR (`LULU_ACCOUNT_CURRENCY`). Die Kosten werden mit dem Kurs `fx_eur` des Landes (`country-config.json`) plus Puffer `FX_BUFFER_BPS` (Standard 5 %) aufgerundet umgerechnet. Danach greift die Mindestmarge.
- **Verkaufsgrenzen (Steuerschwellen):**
  - Gezählt wird der Bruttobetrag je Markt über rollierende 365 Tage, in den USA je Bundesstaat.
  - Bei 80 % geht eine einmalige Meldung an den Betreiber (Postausgang `MARKET_LIMIT_WARNING`).
  - Bei 100 % nimmt der Shop in diesem Markt keine Bestellungen mehr an.
- **Beleg:** Nach bestätigter Zahlung entsteht genau eine Rechnung `AET-<Jahr>-<Kennung>` mit Verkäuferangaben. Dazu kommt eine Bestellbestätigung mit Links zu AGB und Widerrufsbelehrung, Rechnungsnummer und Anschrift.
- **Druck:** Je Bestellung ein Lulu-Druckauftrag mit Innenteil- und Umschlag-PDF per URL. Vor jedem Druck werden Freigabe und sha256 erneut geprüft. Die automatische Übergabe ist erst mit `AUTO_FULFILLMENT=true` aktiv. Sonst gibt der Verlag jeden Druck in der Verwaltung frei und bekommt dafür nach Ablauf der Stornofrist eine Mail; Statusabfrage, Versandmails und Warnungen laufen trotzdem.
- **Shop:** Die AGB-Zustimmung ersetzt den Testhinweis, der Knopf heißt „Zahlungspflichtig bestellen“. Verwaltung (`/admin`, `/api/admin`) nur hinter Cloudflare Access und Betreiberschlüssel.
- **Noch offen vor dem ersten Markt:**
  - Mailversand aus dem Postausgang
  - Lulu-Druckdateien und Preise je Titel im Katalog
  - geprüfte Versandpreise, Gebühren und Kurse
  - D1 anlegen und den Access-Zugang für die Verwaltung einrichten
  - Rechtsseiten online
  - Ende-zu-Ende-Probe mit einer echten Kleinbestellung

## Stornosperre und Meldungen an den Verlag (02.01.2027)

- **Stornosperre:** Eine bezahlte Bestellung wartet 120 Minuten (`CANCEL_HOLD_MINUTES`, Vorgabe aus `checkout-notice.js`), bevor `processQueue` sie an Lulu gibt. Eine Stornierung in dieser Zeit verhindert den Druck sicher; die Prüfung liegt in derselben Datenbankanweisung wie die Übergabe.
- **Meldungen:** Der Shop schreibt an `OPERATOR_EMAIL` je Bestellung und Ursache genau einmal: Druckauftrag unklar, gescheitert, unbezahlt oder nicht begonnen, Stand nicht abrufbar, nach 14 Tagen nicht versandt, Stornierung eingegangen. Ohne Kundenanschrift.
- **Bestelllink:** Die Bestätigung führt zur Bestellung samt Stornoknopf. Der Zugangsschlüssel steht hinter dem `#` und erreicht so kein Serverprotokoll.
- **Löschfrist:** Nie bezahlte Bestellungen samt Anschrift werden 30 Tage nach der letzten Änderung gelöscht (nur Produktion).
- **Bundesstaat:** Nur echte US-Kürzel; sonst ließe sich die Verkaufsgrenze je Staat umgehen.
- **Erstattung:** In der Produktion von Hand in Stripe. Die Rückmeldung `charge.refunded` trägt sie im Shop ein, hält einen noch nicht begonnenen Druck an, schreibt dem Kunden und warnt den Verlag, wenn der Druckauftrag schon läuft. **Der Live-Webhook in Stripe muss dafür neben den zwei Checkout-Ereignissen auch `charge.refunded` senden.**
- Der Markt bleibt geschlossen.

## Länder (02.01.2027)

`country-config.json` ist der einzige Ort für Länderwerte: Währung, Buchformen, Versandpreis je Buchform, Regionen, Postleitzahl, Rückgaberegel, Steuersatz, Verkaufsgrenzen, Kurs und Zahlungsgebühr. Buchpreise stehen je Währung in `catalog.json`.

- **Stand je Land:** `node commerce/app/market-status.mjs` nennt, was noch fehlt. Dieselbe Prüfung (`marketFindings`) sperrt den Shop.
- **Ein Land öffnet nur mit allen drei Schlössern:** kein Befund, also auch `tax_approval` und `sale_approval` mit decision_id und Datum des Verlegers; Eintrag in `LIVE_COUNTRIES`; im Pilotbetrieb `release-plan.json live_enabled`. `blocked` sperrt immer.
- **Neues Land:** Eintrag anlegen, Buchpreise in der Landeswährung ergänzen, Kassenhinweis in `public/checkout-notice.js` und eigene Seite zu Storno und Rückgabe (`pages.withdrawal`) bereitstellen, Lulu-Kosten messen, Verlegerwort eintragen.
- **Versand:** Je Bestellung ein Versandpreis, der höchste der Buchformen im Korb.

## Weitere Titel aufnehmen

1. `node commerce/app/title-candidates.mjs` liest das Buchregister (nur lesend) und listet englische Druckausgaben mit ISBN, Seitenzahl, Listenpreis und fehlenden Nachweisen. Zuerst Titel, die anderswo schon verkauft werden.
2. `node commerce/app/sync-catalog.cjs --write` holt Titel, Autor, ISBN, Umschlagbild und Buchseite aus dem Website-Katalog. Alles bleibt gesperrt.
3. Seitenzahl und Lulu-Profil (`package`) eintragen. `node commerce/app/prepare-lulu.mjs` holt die Umschlagmaße für die Titel in `release-plan.json`. Lulu rechnet den Rücken anders als KDP und Ingram; der Umschlag wird dafür neu abgeleitet, der Innenteil bleibt.
4. Druckdateien mit `verify-lulu.mjs` in der Testumgebung prüfen, im privaten Ordner `E:/AETERNUS/Arbeitsdaten/WEBSHOP_DRUCKDATEIEN` als `<sha256>.pdf` ablegen (nie in Git, das Repo ist öffentlich), Adressen und sha256 in `print_assets` eintragen. Beim Ausrollen nimmt `build.mjs --print-assets <Ordner>` genau die Dateien freigegebener Ausgaben mit und stoppt bei Abweichung oder mehr als 25 MiB.
5. Herstellung und Versand je Land über die Lulu-Kostenabfrage messen, Deckungsbeitrag rechnen, Preise dem Verleger vorlegen.
6. Ein Muster je neuem Lulu-Profil. Danach `approved: true` mit Verlegerwort. Der Kaufknopf auf der Buchseite erscheint dann beim nächsten Websitebau von selbst (`catalog/direct-shop.cjs`).
