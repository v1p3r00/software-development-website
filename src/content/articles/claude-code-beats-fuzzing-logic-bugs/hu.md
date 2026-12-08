---
title: "Anthropic: a Claude Code jobban találja a logikai hibákat, mint a fuzzing"
description: "A Claude 21 javított logikai hibából 11-et talált meg segítség nélkül, a fuzzing egyet sem."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-18 04:00
---

Az Anthropic kutatói négy módszert próbáltak ki arra, hogyan találhatnak MI-modellekkel logikai hibákat a szoftverekben, és a legegyszerűbb működött a legjobban. A december 2-án közzétett tanulmány szerint az, ha egy Claude-modell ügynökként átnézi a kódot, sokkal több hibát talált, mint a fuzzinggal vagy szimbolikus végrehajtással kombinált megoldások.

## A teszt

Logikai hibának azt nevezik, amikor egy program nem omlik össze, de rossz eredményt ad. A klasszikus fuzzing, amely véletlenszerű bemeneteket küld a programnak, jól találja az összeomlásokat, de ezeket gyakran nem veszi észre. A csapat 21 valódi, azóta javított logikai hibából állított össze tesztet, az SQLite-ból (9), a zstd-ből (3), a brotliból (1) és a Rust image-png könyvtárából (8), amelyeket 2016 és 2026 között hoztak nyilvánosságra. A modell csak a javítás előtti kódot látta, és minden hibához olyan bemenetet kellett adnia, amely előhozza. Minden módszer hibánként háromszor futott.

Minden módszert két helyzetben teszteltek. Az informált változatban a modell megtudta, melyik szabályt sérti a hiba. A vak változatban semmilyen segítséget nem kapott.

## Eredmények

A Claude Mythos 5 modellel a fuzzing kimenetének MI-s értékelése informáltan 1, vakon egyetlen hibát sem talált, pedig a fuzzing 8 órán át futott. A modell által vezérelt szimbolikus végrehajtás informáltan 13, vakon egyet sem. Az ügynökként végzett kódátnézés informáltan 20, vakon 11 hibát talált. Amikor a modellnek informális helyességi bizonyítást kellett írnia, informáltan mind a 21, vakon 8 hibát megtalálta.

A szerzők összefoglalója szerint az egyszerűbb módszerek, például az, hogy a nyelvi modellek ügynökként nézik át a kódot, hozták a legjobb eredményt. Az újabb modellek jobban teljesítettek. A vak kódátnézésben a Sonnet 4.5 a 21 hibából 1-et, a Mythos 5.2 15-öt talált meg. Mivel a régebbi hibák benne lehetnek a tanítóadatokban, a csapat külön vizsgálta, mire emlékeznek a modellek. Azon a 9 hibán, amelyre egyik modell sem emlékezett, a Mythos 5.2 így is 5-öt talált.

## Új hibák

A futtatások 316 további hibát is feltártak. Ebből 189 már javítva vagy ismert volt, 127-et most jelentettek. A csapat új sebezhetőségeket ír le a Caliptra hardveres bizalmi alap firmware-ében (CVE-2026-11835), egy macOS segédprogramban, amellyel bármely helyi felhasználó root shellt kaphatott (CVE-2026-43783), és több mint 100 helyességi hibát a Linux eBPF ellenőrzőjében, továbbá több tucat típusbiztonsági hibát a Rust fordítóban.

## Korlátok

A szerzők szerint a vak eredmények sokkal gyengébbek az informáltaknál, vagyis a nehéz rész továbbra is az, hogy kiderüljön, melyik szabályt kell ellenőrizni. A tanulmány nem közöl adatot a költségekről és a számítási időről.

Forrás: [Anthropic](https://www.anthropic.com/research/finding-logic-bugs), 2026. december 2.
