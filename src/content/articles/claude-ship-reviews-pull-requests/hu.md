---
title: "A Claude Ship átnézi és jóváhagyja a pull requesteket"
description: "A Code Review mellé két béta ágenst ad, amelyek szabályfájl alapján hagyhatnak jóvá változtatásokat."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-24 08:00
---

Az Anthropic béta változatban elindította a Claude Ship szolgáltatást. Ezzel a Claude áttekinti a pull requesteket, kijavítja őket, és eldönti, melyik áll készen a beolvasztásra, a csapat által megírt szabályok alapján. A Claude Ship három részből áll.

A Code Review, amely már általánosan elérhető, a teljes kódbázishoz méri a pull requestet, ellenőrzi és csoportosítja a találatait, majd közzéteszi őket a pull requestben. A csapatok tárolónként gyors, normál vagy alapos átnézést választhatnak. A béta állapotú PR Steward azon dolgozik, hogy a pull request zöld maradjon: kezeli a hibás CI-ellenőrzéseket, az ütközéseket és az átnézők megjegyzéseit. Semmit nem hagy jóvá és nem olvaszt be. Minden feltöltés után megírja, mit változtatott és hogyan lehet visszavonni, a fejlesztők pedig a @claude említéssel irányíthatják, vagy a @claude stop paranccsal leállíthatják. A szintén béta Claude Approvals a tárolóban fájlként tárolt jóváhagyási szabályzatot alkalmazza. A rutinszerű változtatásokat jóváhagyhatja, máskor emberi jóváhagyást kér. Az Anthropic azt javasolja, hogy először csak megfigyelő módban fusson.

A fejlesztők a Claude Code /ship parancsával is elindíthatják a folyamatot. A Claude Ship a Team és Enterprise csomagokban érhető el, csak GitHub-tárolókhoz, és a tokenhasználat alapján számláz, az adminisztrátorok által beállított költségkerettel. Nem használhatják azok a szervezetek, amelyek nulla adatmegőrzést vagy saját titkosítási kulcsokat használnak.

Forrás: [Anthropic](https://claude.com/resources/articles/introducing-claude-ship), 2026. november 23.
