---
title: "Záplaty v Mesa zrýchľujú grafiku Intel Alchemist na Linuxe"
description: "Osemnásť opráv v Mesa 26.1 rieši aj chyby obrazu na GPU DG2."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, grafické karty, open source]
date: 2026-01-28 14:45
---

Nové záplaty pre Mesa, open source sadu grafických ovládačov používanú v Linuxe, môžu výrazne zrýchliť niektoré hry na grafických kartách Intel Arc Alchemist a integrovanej grafike Meteor Lake. Wccftech 28. januára 2026 s odvolaním na Phoronix informoval, že jeden test ukázal nárast výkonu o 260 percent. Zmeny boli začlenené do Mesa 26.1.

## Čo záplaty menia

Sériu 18 záplat predložil tím Intelu pre open source grafické ovládače (Francisco Jerez). Pridávajú čiastočné rozbaľovanie povrchov HiZ-CCS, komprimovaného formátu, ktorý GPU od Intelu používajú pre hĺbkové buffery. Doteraz Mesa rozbalila celý hĺbkový buffer, keď hra potrebovala čítať hĺbkové údaje. So záplatami rozbalí len tie oblasti, ktoré úloha naozaj potrebuje.

Kompresia HiZ a CCS tak zostáva aktívna aj pri čítaní hĺbkových údajov. Podľa správy to odstraňuje chyby v obraze a znižuje pamäťovú prevádzku, ktorá často obmedzuje výkon GPU.

## Číslo 260 percent

Hlavné číslo pochádza z jediného testu. Podľa údajov, ktoré citovali Phoronix a Wccftech, sa záznam hry NBA 2K23 v DirectX 11 v rozlíšení 4K s ultra nastaveniami na hardvéri Gfx12.5 zrýchlil o 260 percent. Gfx12.5 je grafická architektúra GPU Alchemist a Meteor Lake.

Analyzovaná bola len jedna hra, takže nie je jasné, nakoľko pomôžu záplaty iným titulom. Podľa Wccftech by sa mohol v podobných situáciách zlepšiť aj starší hardvér Intel. Zlepšenia platia len pre Linux, pretože vo Windows sa Mesa nepoužíva.

## Dlhá cesta

Podľa Phoronixu sa na sérii záplat pracovalo od septembra 2024, teda viac ako rok pred začlenením. Žiadosť o začlenenie je verejne dostupná na GitLabe freedesktop.org, kde sa Mesa vyvíja.

Písali o tom aj: [Phoronix](https://www.phoronix.com/news/Intel-DG2-MTL-Whopping-260p)

Zdroj: [Wccftech](https://wccftech.com/new-mesa-linux-patches-reportedly-deliver-up-to-260-performance-boost-on-intel-alchemist-graphics/), 28. januára 2026
