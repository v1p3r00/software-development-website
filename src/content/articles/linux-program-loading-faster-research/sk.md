---
title: "Výskum autora linkera Mold zrýchľuje načítanie programov v Linuxe 2,7 až 11-krát"
description: "Rui Ueyama a Takahiro Shinagawa rozdeľujú načítanie medzi linker, loader a jadro. FFmpeg sa dostane k funkcii main za 20 ms namiesto 104 ms."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open-source, výkon]
date: 2026-12-18 07:12
image: /articles/linux-program-loading-faster-research/share-sk.jpg
---

Rui Ueyama, hlavný vývojár linkera Mold, a Takahiro Shinagawa z Tokijskej univerzity zverejňujú výskum, podľa ktorého sa programy v Linuxe môžu spúšťať 2,7 až 11-krát rýchlejšie, ak sa upraví linker, dynamický zavádzač (loader) a jadro. Štúdia „Faster Program Loading on Linux“ vyšla na arXiv 15. decembra 2026 a deň nato o nej písal Phoronix. Príklad: FFmpeg sa k funkcii main dostane za 20 ms namiesto 104 ms.

## Problém

Abstrakt štúdie uvádza, že načítanie programu v Linuxe je pomalé, ak program závisí od mnohých alebo veľkých zdieľaných knižníc. Pred spustením programu dynamický zavádzač krok za krokom zostavuje celý jeho obraz v pamäti. Hľadá každý importovaný symbol v zdieľaných knižniciach a aplikuje relokácie. Pri veľkých aplikáciách to môže trvať 100 ms aj viac, kým sa program vôbec dostane do main, a to aj vtedy, keď sú všetky súbory už vo vyrovnávacej pamäti stránok.

Ueyama má na riešenie tohto problému dobré predpoklady. Pred linkerom Mold, ktorý patrí medzi najrýchlejšie dostupné linkery, pracoval na linkeri LLD v projekte LLVM.

## Ako nový návrh funguje

Autori nenechávajú celú prácu na zavádzač pri štarte, ale rozdeľujú ju medzi tri časti:

- Linker si zaznamená, ktorá zdieľaná knižnica definuje každý importovaný symbol, takže ho zavádzač nemusí hľadať.
- Linker ukladá relokácie vo forme, ktorú vie aplikovať jadro, a jadro ich aplikuje lenivo, pri prvom prístupe k stránke.
- Zavádzač mapuje súbory a rieši symboly vo viacerých vláknach.

Pre nasadenie sú dôležité dve rozhodnutia. Zmeny vo formáte ELF sú spätne kompatibilné, takže programy z ich linkera sa načítajú aj na neupravenom Linuxe, len bez zrýchlenia. A na rozdiel od prelinkovania, staršej techniky na zrýchlenie načítania, návrh funguje aj s randomizáciou rozloženia adresného priestoru (ASLR), dôležitou bezpečnostnou funkciou.

## Výsledky

Prototyp otestovali na dvanástich programoch vrátane FFmpeg, Clang a LibreOffice. Načítali sa 2,7 až 11-krát rýchlejšie. Keďže relokácie sa aplikujú iba na stránky, ktoré program skutočne použije, programy, ktoré z main hneď skončia, končia s o 26 až 76 percent menšou súkromnou upravenou (dirty) pamäťou.

Phoronix uvádza aj ďalšie veľké aplikácie, ktoré sa načítavajú pomaly a mohli by z toho profitovať, napríklad Node.js, GIMP, Okular, Octave, Wireshark, Inkscape, MPV a Blender.

## Čo bude ďalej

Zatiaľ ide o výskumný prototyp. Phoronix nepíše, či sú kód alebo záplaty verejné, a na nasadenie v reálnych systémoch je potrebná spolupráca vývojárov linkerov, správcov dynamického zavádzača a komunity okolo jadra Linuxu. Michael Larabel z Phoronixu píše, že dúfa v prevzatie tohto prístupu linkermi, zavádzačmi a jadrom v roku 2027.

Používatelia by to pocítili ako rýchlejší štart veľkých desktopových aplikácií a vývojárskych nástrojov a tiež pri kompilácii, kde sa nástroje ako Clang počas jedného buildu spúšťajú tisíckrát.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-Faster-Program-Loading), [arXiv](https://arxiv.org/abs/2612.23814)
