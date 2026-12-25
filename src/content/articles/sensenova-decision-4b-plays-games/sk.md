---
title: "Otvorený model od SenseTime vyberá herné ťahy bez toho, aby napísal jediné slovo"
description: "SenseNova-Decision-4B ohodnotí možné akcie v jednom prechode. Komprimovaná verzia má potrebovať o niečo viac ako 6 GB videopamäte. Nezávislé testy chýbajú."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "Hráči pretekárskeho e-športu pri simulátoroch počas podujatia"
coverCredit: "Foto: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-správy, ai, gaming]
date: 2026-12-25 07:16
image: /articles/sensenova-decision-4b-plays-games/share-sk.jpg
---

Čínska spoločnosť SenseTime vydala SenseNova-Decision-4B, model s otvorenými váhami, ktorý vyberá z možných akcií bez generovania textu. Vyšiel 23. decembra a v jednej z ukážok jazdí v motokárovej hre SuperTuxKart s otvoreným zdrojovým kódom, kde sa prepracuje zo štvrtého miesta na prvé.

Model má približne štyri miliardy parametrov a prijíma text, obrázky aj video. Základom je Qwen3.5-4B od Alibaby. Váhy a kód na spustenie sú dostupné na Hugging Face pod licenciou Apache 2.0.

## Ako sa rozhoduje

Bežný jazykový model píše odpoveď po kúskoch a každý kúsok zaberie čas. SenseNova-Decision-4B túto fázu vynecháva. Vstup spracuje raz a cez špecializované výstupné vrstvy priradí jednotlivým možnostiam pravdepodobnosť. Dokáže tiež označiť polohu predmetu na obrázku alebo začiatok a koniec udalosti vo videu.

Podľa SenseTime sa to hodí na úlohy, pri ktorých záleží na oneskorení, napríklad v hrách, robotike a automatizácii počítača. V SuperTuxKart model ovláda zatáčanie, plyn, driftovanie a nitro. Druhá ukážka zachytáva, ako v strieľačke z vlastného pohľadu rozpoznáva a sleduje pohyblivé ciele. Wccftech upozorňuje, že zverejnené herné zábery sú zrýchlené.

## Čísla od samotnej firmy

SenseTime testovala model na súbore Decision Index so 48 testami.

- **Obrazové úlohy:** 79,02 bodu v 11 testoch, podľa firmy najlepší výsledok medzi modelmi tejto veľkosti
- **Textové úlohy:** 75,80 bodu v 37 testoch, podľa firmy viac než 27B model Decider od Perplexity
- **Nástroje a automatizácia:** 90,15 bodu, najsilnejšia textová kategória
- **Znalosti a uvažovanie:** 65,30 bodu, najslabšia kategória

Všetky výsledky pochádzajú priamo od SenseTime.

## Aký hardvér potrebuje

Úplné váhy majú 9,09 GB. Osembitová verzia bola plánovaná na 24. decembra a má potrebovať o niečo viac ako 6 GB videopamäte, takže by stačila karta ako GeForce RTX 3060 s 8 GB. Ohlásená je aj menšia štvorbitová verzia.

## Obmedzenia a otvorené otázky

Model nevie viesť rozhovor ani slovami zdôvodniť svoju voľbu. Dokumentácia varuje, že môže prehliadnuť malé predmety, rozmazané detaily a veľmi krátke udalosti a že vysoká pravdepodobnosť nezaručuje správnu odpoveď. Vývojári odporúčajú pridať medzi možnosti aj položku pre neznámy výsledok a neisté prípady posúvať na kontrolu.

Wccftech vymenúva, čo ešte chýba: nezávislé merania rýchlosti, testy v hrách, ktoré model predtým nevidel, a údaje o tom, nakoľko spomalí náročnú hru na tej istej grafickej karte. Portál vidí možné využitie pri postavách riadených počítačom a pri automatickom testovaní hier.

## Čo to znamená pre vašu firmu

Mnohé kancelárske úlohy sú skôr rozhodovaním než písaním: ktorému oddeleniu patrí e-mail, či je faktúra úplná, ktoré tlačidlo nasleduje v procese. Malý model, ktorý iba vyberá zo zoznamu, môže bežať na vlastnom počítači firmy a jeho odpovede sa kontrolujú ľahšie než voľný text.

Skôr než sa naň spoľahnete, vyskúšajte ho na vlastných údajoch. Porovnajte jeho voľby s rozhodnutiami, ktoré už vaši zamestnanci urobili, nastavte prah istoty a všetko pod ním prenechajte človeku.

Zdroje: [Wccftech](https://wccftech.com/chinas-new-qwen-based-4b-ai-model-can-play-games-without-generating-text-will-run-on-8-gb-gaming-gpus/), [Hugging Face](https://huggingface.co/sensenova/SenseNova-Decision-4B)
