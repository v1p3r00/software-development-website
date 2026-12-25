---
title: "Tím Expo ukazuje Exact, framework v Ruste na tvorbu aplikácií s pomocou AI agentov"
description: "Exact vytvára natívne aplikácie pre telefóny, počítače a web z jedného zdroja. Má otvorený kód s licenciou MIT, zatiaľ ide o skorú ukážku."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, programming, app-development]
date: 2026-12-25 07:24
image: /articles/exact-framework-expo-team/share-sk.jpg
---

Tím stojaci za Expo, obľúbenou sadou nástrojov pre React Native, pracuje na novom spôsobe tvorby aplikácií pre viac platforiem z jedného zdroja. Volá sa Exact, jeho behové prostredie je napísané v Ruste a má vlastný jazyk, v ktorom majú písať a ladiť kód AI agenti. Projekt predstavil 23. decembra portál InfoQ. Zatiaľ je vo fáze ukážky.

## Nový jazyk Contract

Exact nepoužíva React Native ani Expo SDK. Rozhranie, dátové schémy, dopyty a synchronizované zápisy sa opisujú v jazyku Contract, ktorý je silne typovaný a založený na odsadzovaní. Prekladač z neho vytvorí plán a ten vykonáva prostredie v Ruste.

Jazyk je zámerne obmedzený. Podľa projektu v ňom nie sú rekurzívne cykly, skryté reťazce vedľajších efektov ani prudké skoky pri prekresľovaní. Logiku aplikácie možno písať v TypeScripte, v Ruste alebo v kombinácii oboch. Na bežný kód sa odporúča TypeScript, na časti náročné na výkon Rust.

Zobrazenie zabezpečujú nástroje daného systému: UIKit na iOS, AppKit na macOS, natívne prvky na Androide a bežné DOM a CSS na webe. Webové behové prostredie má približne 20 KB.

## Navrhnuté pre agentov

InfoQ opisuje Exact ako systém od začiatku prispôsobený AI agentom. V praxi to znamená tri veci:

- Chybové hlásenia prekladača vysvetlia správnu syntax vtedy, keď je potrebná, takže agent nemusí vopred načítať dlhú príručku.
- Vstavané nástroje umožňujú agentovi prezrieť strom rozhrania, rozloženie, pôvod prvkov a snímky obrazovky.
- Bežiacu aplikáciu dokáže agent ovládať a kontrolovať zvonka cez strom prístupnosti.

## Na veľké aplikácie je priskoro

Stránka projektu na GitHube uvádza, že Exact ešte nedosiahol verziu 1.0 a mení sa každý deň. Neexistuje hotový inštalačný balík ani záruka, že programové rozhrania zostanú rovnaké. Doplnky pre React Native a Flutter s ním nefungujú.

Najvyspelejšie sú podľa InfoQ verzie pre iOS, macOS a web. Android, Windows a terminál sa dajú vyskúšať, Linux je rozpracovaný. Súbor README však označuje Linux za funkčný a Windows za skorú verziu, preto si pred testom overte stav konkrétnej platformy.

Používateľ Redditu s prezývkou hydromoll opisuje prenos existujúcej aplikácie v React Native s desiatimi funkciami pomocou AI agenta. Výsledkom je asi 8 600 riadkov v jazykoch Contract a TypeScript. Na veľké produkčné aplikácie však Exact neodporúča, pretože je stále v alfa stave a má drobné vizuálne chyby.

## Čo to znamená pre vašu firmu

Ak máte aplikáciu v Expo alebo React Native, zatiaľ sa nič nemení. Exact je samostatný projekt a prechod naň by znamenal prepísať rozhranie.

Priskoro je aj na novú firemnú aplikáciu, keďže aktualizácia môže rozbiť existujúci kód. Sledovať ho sa oplatí, ak vaši vývojári už bežne pracujú s AI agentmi, lebo tento nástroj počíta práve s ich spôsobom práce. Kód je dostupný pod licenciou MIT, takže malý interný test vás bude stáť len čas.

Zdroje: [InfoQ](https://www.infoq.com/news/2026/12/exact-cross-platform-apps/), [GitHub](https://github.com/expo/exact)
