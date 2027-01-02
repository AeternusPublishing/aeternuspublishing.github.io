# Redaktioneller Standard der deutschen Website

Verbindlich seit 2. Januar 2027 auf Verlegerauftrag, für jede bestehende und jede neue Seite.

## Organisches Deutsch

- Jeder Text muss klingen, als hätte ihn ein gebildeter Muttersprachler geschrieben, der keinen fremden Satz vor Augen hatte. Gedanken übertragen, keine Satzgerüste.
- Verstehen, frei formulieren, am Original oder an der Quelle zurückprüfen.
- Keine Werkstattsprache, keine leeren Steigerungen, keine Szenenketten in Buchbeschreibungen.
- Eine neue Seite geht erst nach einer eigenen Lesung auf Klang und Verständlichkeit online.

## Änderungen an bestehenden Texten

- Geändert wird nur bei nachgewiesenem Mangel, nie für eine Kennzahl und nie zur bloßen Vereinheitlichung. Gute Texte bleiben stehen.
- Jede Änderung gehört zu genau einem Textfeld: Datei, Kennung des Werks oder Autors, Feld, Sprache. Keine seiten- oder projektweite Textersetzung.
- Felder, die beide Sprachen nutzen, vor der Änderung trennen und danach die englische Website vergleichen.
- Sachangaben brauchen eine geöffnete Quelle. „Erstmals“, „einzig“ und „vollständig“ stehen nur mit Nachweis.

## Editionsphilosophie

Der Text der Seite `/edition/` ist vom Verleger freigegeben und bleibt dauerhaft erhalten. `scripts/check-editorial.cjs` vergleicht ihn mit seiner Prüfsumme. Die Prüfsumme wird nur nach einem ausdrücklichen Verlegerwort erneuert.

## Leseproben

Leseproben stammen unmittelbar aus dem freigegebenen Werktext und werden nie von Hand bearbeitet: `scripts/sync-reading-sample.py`. Nach jeder abgeschlossenen Übersetzungsrevision und jedem Tausch eines Buches wird die Leseprobe neu übernommen, erst wenn die neue Fassung im Verkauf ist.

## Buchempfehlungen

`catalog/kinship-de.cjs` nennt je Buch drei Titel nach literarischer Verwandtschaft: Autor und Zyklus, Erzähltradition, historischer Bezug. Jedes neue Buch bekommt dort einen Eintrag; die Nachbartitel werden mitgeprüft. Ohne Eintrag besteht die Seite die Prüfung nicht.
