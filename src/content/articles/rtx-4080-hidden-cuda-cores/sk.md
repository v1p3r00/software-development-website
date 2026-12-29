---
title: "Na karte RTX 4080 sa vraj podarilo zapnúť 256 vypnutých jadier CUDA"
description: "Podľa príspevku na Reddite má karta 9984 aktívnych jadier namiesto 9728, a to bez upraveného VBIOS. Zisk je 2,6% a Nvidia takéto zásahy nepodporuje."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardware, graphics, reverse-engineering]
date: 2026-12-29 07:14
image: /articles/rtx-4080-hidden-cuda-cores/share-sk.jpg
---

Na Reddite sa objavilo tvrdenie, že sa na karte Nvidia GeForce RTX 4080 dá zapnúť 256 jadier CUDA vypnutých z výroby. Príspevok pochádza z účtu itscrss. Karta podľa neho hlási 9984 jadier namiesto pôvodných 9728, píše Wccftech 28. decembra 2026. Upravený VBIOS, teda firmvér uložený na karte, na to vraj nebol potrebný. Ide o neoficiálny pokus a nezávislé potvrdenie sme nenašli.

## Prečo má karta vypnuté jadrá

Grafické čipy sú veľké a niektorá ich časť býva po výrobe chybná. Výrobcovia preto niekoľko blokov vypnú a čip predajú ako lacnejší model. Niekedy je vypnutý blok v poriadku a nepracuje iba preto, aby mali všetky karty s rovnakým názvom rovnaký výkon.

Nvidia združuje jadrá do jednotiek Streaming Multiprocessor, skrátene SM. V rade RTX 40 má jedna SM 128 jadier CUDA. Dve jednotky navyše teda znamenajú 256 jadier.

## Čísla

- **RTX 4080 z výroby:** 76 SM, 9728 jadier
- **Upravená karta:** 78 SM, 9984 jadier
- **RTX 4080 Super:** 80 SM, 10 240 jadier

Zisk je 2,6%. V hrách by ste si ho aj v najlepšom prípade sotva všimli, pretože rýchlosť závisí aj od pamäte, taktu a limitu spotreby. Výsledky z hier sme v správe nenašli.

## Nie každý blok sa dá obnoviť

Dve jednotky by sa podľa príspevku mohli dať zapnúť aj na iných kartách RTX 40, ak nemajú skutočnú chybu. Existujú však jasné hranice:

- Ak je vypnutý celý Graphics Processing Cluster, jeho jednotky sa vrátiť nedajú.
- Ďalšie dve jednotky na RTX 4080 blokuje mechanizmus, ktorý Wccftech označuje ako OPT. V súčasnosti sa nedá obísť.

Pri RTX 4090 by podobný pokus mohol pridať 512 jadier. Zatiaľ ho nikto neoveril, takže ide len o teóriu.

## Séria podobných pokusov

Nie je to prvá snaha získať zo starších kariet GeForce viac. V októbri sme písali o nástroji [NV UEFI Unlocker](/sk/articles/nv-uefi-unlocker-rtx-tensor/), ktorý zvyšuje výpočtový výkon pre AI na kartách RTX 20, 30 a 40. Ten odstraňuje obmedzenie výpočtov. Nový pokus zapína fyzické jednotky, čo je iná vec.

## Riziká

Jednotka mohla byť vypnutá z dobrého dôvodu. Ak je chybná, môže spôsobiť pády, chyby obrazu alebo nesprávne výsledky výpočtov, a tie sa dajú ľahko prehliadnuť. Jednotky navyše zvyšujú aj spotrebu. Nvidia takéto úpravy nepodporuje a môžu ovplyvniť záruku. Vyjadrenie Nvidie článok Wccftech neobsahuje.

## Čo to znamená pre vás

Ak na RTX 4080 hráte alebo pracujete, nechajte ju tak. Zisk 2,6% nestojí za nestabilný počítač. Malá zmena nastavení v hre prinesie viac a vrátite ju za pár sekúnd.

Pozor si dajte aj pri kúpe použitej karty. Ak niekto ponúka "odomknutú" RTX 4080, žiadajte pôvodný stav a pred zaplatením kartu aspoň hodinu skúšajte pod záťažou.

Zdroj: [Wccftech](https://wccftech.com/modder-unlocks-additional-256-cuda-cores-on-nvidia-geforce-rtx-4080/)
