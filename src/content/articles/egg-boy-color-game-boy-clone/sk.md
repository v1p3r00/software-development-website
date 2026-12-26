---
title: "Egg Boy Color vtesnal pôvodné čipy Game Boy Color do puzdra veľkého ako kazeta"
description: "Hliníková konzola používa pôvodný procesor a pamäť s moderným 1,54-palcovým displejom. Celý projekt má neskôr vyjsť ako open source."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Domáci elektronický pracovný stôl s nástrojmi a súčiastkami"
coverCredit: "Foto: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-správy, maker, retro]
date: 2026-12-26 07:01
image: /articles/egg-boy-color-game-boy-clone/share-sk.jpg
---

Vo svete domácich kutilov vznikol funkčný Game Boy Color, ktorý je veľký približne ako kazeta pre Game Boy Advance. Egg Boy Color využíva procesor a pamäť z pôvodnej konzoly Nintendo a má fialové hliníkové puzdro. Projekt predstavil 25. decembra Hackaday.

Článok uvádza ako meno autora Chris, na fóre BitBuilt projekt vystupuje pod prezývkou leggomyfroggo. Zariadenie vzniklo do súťaže fóra za rok 2026 a na profile je odznak za prvé miesto v tomto ročníku.

## Staré čipy, nový displej

Hlavné súčiastky sú pôvodné, hry teda nebežia v emulátore. Obrazový signál pre moderný displej prevádza mikrokontrolér RP2040, čip známy z dosky Raspberry Pi Pico.

- **Displej:** 1,54 palca, štvorcový, 320 x 320 bodov
- **Batéria:** približne 200 mAh, aspoň pár hodín hrania so zapnutým podsvietením
- **Nabíjanie:** USB-C
- **Zvuk:** malý mono reproduktor, bez výstupu na slúchadlá
- **Puzdro:** frézovaný hliník, fialový ako verzia Grape konzoly Game Boy Color

Obraz sa zobrazuje v oboch smeroch dvojnásobne zväčšený. Jas aj hlasitosť sa nastavujú jedným bočným tlačidlom cez ponuku na displeji.

## Hry na konektore M.2

Bežná kazeta by bola skoro taká veľká ako samotné zariadenie. Namiesto pôvodnej zásuvky je tu preto konektor M.2, aký používajú disky SSD v notebookoch. Pasujú doň malé kazety navrhnuté pre starší projekt Time Frog Color, čo je Game Boy Color na zápästie.

Medzi prvými vyskúšanými hrami boli Tetris a Super Mario Land 2 a obe sa spustia.

## Čo nefunguje dokonale

Pracovný denník otvorene opisuje aj slabé miesta. V niektorých scénach s posunom obrazu, napríklad na mape v Super Mario Land 2, vypadávajú snímky alebo je obraz kockatý. Ukazovateľ batérie má päť úrovní, no zariadenie neoznámi, že je nabíjanie hotové.

Dve plánované funkcie sa nestihli, magnetický nabíjací dok a podpora kábla na prepojenie dvoch konzol. Pôvodným cieľom bola veľkosť vhodná na kľúčenku. Rozmery vyšli, zatiaľ však chýba očko na zavesenie.

## Štyri mesiace práce

Denník sa začína koncom mája 2026. V septembri sa našla a opravila chyba v zapojení a puzdro sa frézovalo a farbilo pár dní pred prihlásením do súťaže 30. septembra.

Druhá verzia dosky je pripravená na osadenie. Celý projekt má podľa denníka vyjsť ako open source približne v čase, keď bude zverejnené video o stavbe. O predaji sa nehovorí.

## Čo to znamená pre vás

Egg Boy Color sa kúpiť nedá. Po zverejnení súborov si ho budú môcť skúsení kutili postaviť, potrebujú však jemné spájkovanie, vlastnú dosku a prístup k frézke. Nutné sú aj čipy zo skutočného Game Boy Color, preto radšej hľadajte pokazenú konzolu a nerozoberajte funkčnú.

Denník sa oplatí prečítať, aj keď zariadenie nikdy nepostavíte. Popri hotovom výsledku ukazuje aj chyby a zmeny plánov, čo sa hodí pri každom elektronickom projekte.

Zdroje: [Hackaday](https://hackaday.com/2026/12/25/egg-boy-color-was-designed-to-crack-a-smile-no-matter-the-size/), [BitBuilt](https://bitbuilt.net/forums/posts/77426/)
