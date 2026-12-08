---
title: "Linux 7.0 prináša rýchlejší swap a podporu ovládača Rock Band 4"
description: "Vydanie mení aj správanie Intel TSX."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, jadro]
date: 2026-04-13 01:45
---

Linus Torvalds vydal Linux 7.0. Nové jadro prináša rýchlejšiu prácu so swapom, vylepšenia súborových systémov, lepšiu podporu notebookov a podporu gitár Rock Band 4 cez Bluetooth a bude ho používať aj Ubuntu 26.04 LTS. Vydanie bolo oznámené v e-mailovej konferencii jadra 12. apríla 2026 a OMG! Ubuntu zmeny zhrnul v ten istý deň.

## Prečo 7.0

Prechod na nové hlavné číslo neznamená žiadny osobitný míľnik. Prvé číslo sa zvyšuje, keď je druhé už príliš veľké, ako to bolo aj pri prechodoch na 5.0 a 6.0.

## Rýchlejší swap

Linux 7.0 obsahuje druhú fázu prepracovania tabuľky swapu. V testoch sa priepustnosť zvýšila až o 20 percent, keď procesy zdieľajú odswapovanú pamäť, napríklad Redis so zapnutou perzistenciou. Na bežných desktopoch sú zisky menšie. Zram, ktorý drží komprimovaný swap v pamäti, teraz môže komprimované dáta zapisovať priamo na záložné zariadenie na disku.

## Súborové systémy

- EXT4 rýchlejšie zvláda súbežné zápisy s priamym I/O
- NTFS3 dostáva oneskorenú alokáciu, súborové operácie založené na iomap a lepšie čítanie dopredu
- exFAT číta viacero klastrov naraz, čo v teste s 512-bajtovými klastrami zrýchlilo čítanie asi o 10 percent
- nový všeobecný rámec hlási chyby súborových systémov do používateľského priestoru cez fsnotify
- XFS sa dokáže opravovať sám pomocou démona na pozadí, ktorý spravuje systemd

## Hardvér

Inštrukcie Intel TSX sú znova predvolene zapnuté s nastavením „auto“, na dotknutých procesoroch zostávajú vypnuté. Na doskách Rockchip RK3588 a RK3576 funguje hardvérové dekódovanie H.264 a H.265 v hlavnom jadre bez jadra od Rockchipu. Staršie grafiky Radeon GCN 1.0 a 1.1 dostávajú opravy stability, otvorený ovládač NVK pre karty Nvidia znova podporuje veľké stránky a grafiky Intel Arc série B môžu prejsť do úsporného stavu D3cold.

Vylepšenia dostávajú notebooky ASUS, HP, Lenovo a TUXEDO. Nová podpora vstupných zariadení zahŕňa gitary Rock Band 4 s Bluetooth pre PS4 a PS5 a klávesnicu Logitech K980 cez Bluetooth.

## Ďalšie zmeny

Podpora Rustu v jadre už nie je označená ako experimentálna. Medzi ďalšie zmeny patria postkvantové podpisy ML-DSA, odstránenie podpisovania modulov pomocou SHA-1, počiatočné dekódovanie AV1 cez V4L2, podpora USB-C pre Apple Silicon, podpora SpacemiT K3 a filtrovanie BPF pre io_uring. Stará funkcia laptop_mode bola odstránená, podľa vysvetlenia od Johannesa Weinera sa už neoplatí námaha, ktorú si vyžaduje.

## Kto ho dostane

Ubuntu 26.04 LTS príde s Linuxom 7.0. Distribúcie s rýchlym cyklom vydaní, napríklad Fedora a Arch Linux, nové jadrá zvyčajne preberajú v priebehu týždňov. Používatelia iných verzií Ubuntu si môžu nainštalovať mainline zostavy, OMG! Ubuntu to však väčšine ľudí neodporúča, pretože im chýbajú niektoré úpravy špecifické pre Ubuntu a vývojári Ubuntu ich nepodporujú.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/linux-7-0-kernel-features), 13. apríla 2026
