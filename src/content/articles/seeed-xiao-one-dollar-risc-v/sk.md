---
title: "Seeed Studio predstavuje XIAO CH32X035, dosku RISC-V za jeden dolár"
description: "Miniatúrna doska má USB-C, 18 pinov a podporu Arduina, no chýba jej bezdrôtové spojenie. Prvých 1 000 kusov sa vypredalo ešte pred uvedením."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Doska Raspberry Pi zhora"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-správy, maker, risc-v, mikrokontrolér]
date: 2026-12-29 07:03
image: /articles/seeed-xiao-one-dollar-risc-v/share-sk.jpg
---

Seeed Studio predstavuje XIAO CH32X035, malú dosku s mikrokontrolérom za 1 dolár. Firma o nej píše na blogu 23. decembra 2026. Prvých 1 000 kusov sa minulo ešte pred oficiálnym uvedením. Obchod teraz prijíma predobjednávky, najviac 20 kusov v jednej objednávke.

## Čo dostanete za dolár

Mikrokontrolér je malý počítač, ktorý vykonáva jeden program, napríklad číta senzor alebo zapína svetlo. Na tejto doske je čip CH32X035 od čínskeho výrobcu WCH. Má jedno 32-bitové jadro RISC-V s frekvenciou do 48 MHz. RISC-V je otvorená inštrukčná sada, takže výrobcovia čipov za ňu neplatia licenciu ako pri procesoroch Arm.

Hlavné údaje podľa Seeed Studio a Notebookcheck:

- **Rozmery:** 21 x 17,8 mm
- **Pamäť:** 20 KB RAM a 62 KB flash
- **Piny:** 18, z toho 10 číta aj analógové signály
- **Rozhrania:** UART, I2C, SPI a USB-C
- **Na doske:** zelená LED, RGB LED, tlačidlá reset a boot

Cez USB ide napájanie aj dáta. Čip podporuje USB priamo, preto sa doska môže po pripojení k počítaču správať ako USB zariadenie.

## Ako sa programuje

Funguje s bezplatným Arduino IDE aj s PlatformIO. Seeed Studio má návod pre začiatok a medzi príkladmi uvádza blikanie LED, čítanie senzorov a USB zariadenia.

Najviac si treba strážiť pamäť. S predvoleným zavádzačom zostane z 62 KB flash na váš program 46 KB. Stačí to na senzory, tlačidlá a jednoduché ovládanie. Veľké grafické knižnice ani dlhé texty sa tam nezmestia.

## Bez wifi a Bluetooth

Doska nemá bezdrôtové spojenie. Ak má projekt posielať údaje do telefónu alebo domácej siete, potrebujete samostatný rádiový modul alebo inú dosku. Na takéto úlohy býva jednoduchšia doska s čipom ESP32.

Notebookcheck novinku zhruba prirovnáva k Arduino MKR Zero. Samotný blog neuvádza prevádzkové napätie ani spotrebu. Pred pripojením senzorov alebo batérie si preto pozrite dokumentáciu a schému zapojenia.

## Dostupnosť

Notebookcheck 27. decembra uvádza, že doska je vypredaná, a zásoby v európskych či amerických skladoch sa mu nepodarilo potvrdiť. Nové dodávky ohlasuje Seeed Studio v newsletteri XIAO.

Cena platí iba za dosku. Príspevok nespomína dopravu, daň ani clo. Pri jedinom kuse za dolár môže doručenie do Európy stáť oveľa viac než samotný výrobok. Oplatí sa preto objednať viac kusov alebo dosku pridať k väčšiemu nákupu.

Školy, komunitné dielne a FabLaby môžu požiadať o dosky zadarmo. Seeed Studio odporúča písať z oficiálnej adresy inštitúcie.

## Čo to znamená pre vás

Pri takejto cene môžete dosku nechať v hotovom projekte a nemusíte ho rozoberať kvôli ďalšiemu. Hodí sa na krúžky a workshopy, kde si každý účastník odnesie vlastný kus. Ak však s elektronikou len začínate, ľahšie sa budete učiť na doske s väčšou pamäťou, wifi a početnejšou komunitou.

Zdroje: [Seeed Studio](https://www.seeedstudio.com/blog/2026/12/23/meet-the-seeed-studio-xiao-ch32x035-a-risc-v-development-board-for-just-1/), [Notebookcheck](https://www.notebookcheck.net/Microcontroller-for-just-1-Seeed-Studio-launches-tiny-RISC-V-board-with-USB-Type-C.1489485.0.html)
