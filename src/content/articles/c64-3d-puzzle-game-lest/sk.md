---
title: "LEST prináša na Commodore 64 3D logickú hru z vlastného pohľadu"
description: "Obraz vykresľuje optimalizovanými znakovými bunkami a cache. Pri vývoji pomohol Claude Code."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasická 16-bitová herná konzola s ovládačom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-správy, hry, retro]
date: 2026-12-06 20:15
---

LEST je nová logická 3D hra z pohľadu prvej osoby pre Commodore 64, domáci počítač z roku 1982 s procesorom 1 MHz a 64 KB pamäte. Jej autor Jonathan Field, ktorý publikuje ako needlestack, chcel zistiť, či nemodifikovaný C64 zvládne 3D hru z pohľadu prvej osoby v plnom rozlíšení a so slušnou snímkovou frekvenciou. Jeho odpoveď: lepšie, než čakal. Hackaday o hre napísal 6. decembra.

## Vôbec nie bitmapa

3D pohľad vyzerá ako bitmapa vykreslená raycastingom, no v skutočnosti je zložený zo znakov. Obrazovka je mriežka 40 x 25 vlastných znakových buniek, čo vo viacfarebnom režime dáva 160 x 200 pixelov. Pre každú snímku renderer vyberie najmenšiu sadu znakov, ktorá najlepšie zodpovedá vzoru hrán stien. Ide o štatistický odhad, nie o presnú geometriu. Podľa Hackaday musí obraz vyzerať len dostatočne podobne.

Ďalšie triky udržiavajú prácu na snímku malú. Počíta sa len horná polovica scény a dolná je zrkadlová kópia vytvorená prepnutím na zrkadlovú sadu znakov. Malá vyrovnávacia pamäť prekresľuje len časti obrazovky, ktoré sa menia. Podľa popisu projektu engine používa aj raycasting s binárnym vyhľadávaním, interpolované hrany stien a hardvérové sprity C64 pre všetky objekty a postavy. Úrovne sa načítavajú z disku podľa potreby cez Krillov loader, známy rýchly zavádzač zo scény C64.

## Desať úrovní

Hra má desať úrovní. Hráč sa pohybuje k východom a môže zdvíhať a pokladať predmety, aby vyriešil hádanky. Hrá sa na klávesnici alebo joystickom v ktoromkoľvek porte. Hackaday návod nedal, no poznamenal, že fanúšikovia seriálu Doctor Who môžu mať malú výhodu.

## Napísané s AI asistentom

Field hru napísal s modelom Claude od Anthropicu v Claude Code a podľa Hackaday výkon optimalizoval tiež s pomocou Claude Code. Vlastný kód a grafika projektu vychádzajú pod licenciou MIT. Cudzie časti ako Krillov loader a dekompresor Exomizer si ponechávajú vlastné licencie.

Hra je stále označená ako predbežná verzia. V prehliadači beží na [needlestack.github.io/lest-c64](https://needlestack.github.io/lest-c64/), v emulátore VICE alebo na skutočnom hardvéri ako obraz disku alebo obraz cartridge EasyFlash. Zdrojový kód a návod na zostavenie sú na [GitHube](https://github.com/needlestack/lest-c64).

Zdroj: [Hackaday](https://hackaday.com/2026/12/06/3d-puzzle-game-for-c64-uses-every-optimization-there-is/), 6. decembra 2026
