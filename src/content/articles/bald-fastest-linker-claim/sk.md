---
title: "Nový open-source linker Bald tvrdí, že je najrýchlejší"
description: "Konkuruje nástrojom Mold, Wild, GNU ld a LLVM LLD."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, vývoj, open source]
date: 2026-12-05 01:45
---

Bald je nový otvorený linker, ktorý jeho autor Kevin Heavey nazýva najrýchlejším linkerom na svete. Oznámenie vyšlo 4. decembra 2026 na blogu a kód je na GitHube pod licenciou MIT. Phoronix o ňom informoval v ten istý deň.

## Čo robí linker

Linker je posledným krokom pri zostavovaní programu. Spojí objektové súbory z kompilátora do jedného spustiteľného súboru alebo knižnice. Pri veľkých projektoch, napríklad prehliadačoch alebo herných enginoch, môže linkovanie trvať sekundy až minúty a musí sa opakovať po každej zmene. Preto je rýchlosť linkera dôležitá pre vývojárov čakajúcich na zostavenie. V posledných rokoch o tento čas súperili rýchlejšie linkery ako mold, LLD z LLVM a Wild.

## Tvrdenia

Heavey zverejnil merania studeného linkovania, teda úplného linkovania bez využitia predchádzajúcej práce. Podľa oznámenia:

- na Linuxe (ELF) je Bald 1,56-krát rýchlejší ako mold pri siedmich aplikáciách
- na macOS (Mach-O) je 1,62-krát rýchlejší ako vlastný linker Apple a 2,52-krát rýchlejší ako ld64.lld pri 14 linkovaniach
- na Windows (PE/COFF) je 1,3-krát rýchlejší ako linker od RAD a 1,8-krát rýchlejší ako LLD pri šiestich aplikáciách
- pri WebAssembly je 4,84-krát rýchlejší ako LLD a 1,72-krát rýchlejší ako Wild pri ôsmich vláknach

Podľa Heaveyho Bald zatiaľ porazil konkurenciu vo všetkých meraných úlohách, súhrnné čísla však skrývajú rozdiely medzi jednotlivými úlohami.

## Inkrementálne linkovanie

Druhou časťou ponuky Baldu je inkrementálne linkovanie, ktoré využije prácu z predchádzajúcich linkovaní, takže malá zmena kódu nevyžaduje úplné nové linkovanie. Podľa Heaveyho to väčšina linkerov neponúka, pretože je to náročné. Bald to pridáva k rýchlejšiemu úplnému linkovaniu. Heavey žiada používateľov, aby nahlásili prípady, keď je inkrementálne linkovanie pomalšie.

## Výhrady

Podľa vlastných slov Heavey nie je expert na linkery a FOSSWire poznamenal, že Bald vznikol čiastočne s pomocou AI. Merania pochádzajú od samotného projektu a zatiaľ pokrývajú obmedzený súbor úloh. Heavey tiež upozorňuje, že linkery vo všeobecnosti môžu mať zriedkavé, ale vážne chyby. Nezávislé merania a testy na veľkých reálnych projektoch ukážu, či tvrdenia o rýchlosti platia a či je výstup dosť spoľahlivý pre produkčné zostavenia.

Kód je na [GitHube](https://github.com/kevinheavey/bald).

Písali o tom aj [blog Kevina Heaveyho](https://heavey.dev/2026/12/04/bald/).

Zdroj: [Phoronix](https://www.phoronix.com/news/Bald-Linker), 4. decembra 2026
