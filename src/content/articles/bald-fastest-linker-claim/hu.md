---
title: "A leggyorsabb linkernek mondja magát az új, nyílt forrású Bald"
description: "A Molddal, a Wilddel, a GNU ld-vel és az LLVM LLD-vel versenyez."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, fejlesztés, nyílt forráskód]
date: 2026-12-05 01:45
---

A Bald egy új, nyílt forráskódú linker, amelyet szerzője, Kevin Heavey a világ leggyorsabb linkerének nevez. 2026. december 4-én egy blogbejegyzésben jelentette be, és MIT-licenccel tette közzé a GitHubon. A Phoronix ugyanaznap írt róla.

## Mit csinál a linker

A linker a programépítés utolsó lépése. A fordító által készített objektumfájlokat egyetlen futtatható állománnyá vagy könyvtárrá fűzi össze. Nagy projekteknél, például böngészőknél vagy játékmotoroknál a linkelés másodpercekig, akár percekig is tarthat, és minden módosítás után meg kell ismételni. Ezért a linker sebessége fontos a buildekre váró fejlesztőknek. Az elmúlt években olyan gyorsabb linkerek versengtek ezért az időért, mint a mold, az LLVM LLD-je és a Wild.

## Az állítások

Heavey hideg linkelési méréseket közölt, vagyis korábbi munka újrahasznosítása nélküli teljes linkeléseket. A bejelentés szerint:

- Linuxon (ELF) a Bald 1,56-szor gyorsabb a moldnál hét alkalmazás linkelésénél
- macOS-en (Mach-O) 1,62-szer gyorsabb az Apple saját linkerénél és 2,52-szer gyorsabb az ld64.lld-nél 14 linkelésnél
- Windowson (PE/COFF) 1,3-szor gyorsabb a RAD linkerénél és 1,8-szor gyorsabb az LLD-nél hat alkalmazásnál
- WebAssemblynél 4,84-szer gyorsabb az LLD-nél és 1,72-szer a Wildnál nyolc szálon

Heavey szerint a Bald eddig minden mért terhelésen legyőzte a versenytársakat, de hozzátette, hogy az összesített számok elfedik a terhelések közötti eltéréseket.

## Inkrementális linkelés

A Bald másik erőssége az inkrementális linkelés, amely a korábbi linkelések munkáját használja fel, így egy kis kódváltozás után nem kell mindent újralinkelni. Heavey szerint a legtöbb linker ezt nem kínálja, mert nehéz megvalósítani. A Bald ezt a gyorsabb teljes linkelés mellé adja. Heavey arra kéri a felhasználókat, jelezzék, ha az inkrementális linkelés valahol lassabb.

## Fenntartások

Heavey saját bevallása szerint nem linkerszakértő, a FOSSWire pedig megjegyezte, hogy a Bald részben AI segítségével készült. A mérések magától a projekttől származnak, és egyelőre korlátozott számú terhelést fednek le. Heavey arra is figyelmeztetett, hogy a linkerekben általában lehetnek ritka, de súlyos hibák. Független mérések és nagy, valós projekteken végzett tesztek mutatják majd meg, megállják-e a helyüket a sebességi állítások, és elég megbízható-e a kimenet éles buildekhez.

A kód a [GitHubon](https://github.com/kevinheavey/bald) érhető el.

Erről írt még [Kevin Heavey blogja](https://heavey.dev/2026/12/04/bald/).

Forrás: [Phoronix](https://www.phoronix.com/news/Bald-Linker), 2026. december 4.
