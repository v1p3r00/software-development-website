---
title: "Fortnite sa dá v bete hrať na Linuxe"
description: "Windows verzia beží cez Proton vďaka Easy Anti-Cheat for Linux v2. SteamOS zatiaľ podporovaný nie je."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasická 16-bitová herná konzola s ovládačom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-správy, hry, linux]
date: 2026-12-02 18:45
---

Fortnite sa teraz dá na Linuxe hrať v bete, Windows verzia beží cez vrstvu kompatibility Proton. Epic Games to umožnil druhou verziou Easy Anti-Cheat pre Linux. O bete informoval 2. decembra 2026 OMG! Ubuntu v článku s podpisom Joey Sneddon.

## Ako to funguje

Oznámenie Epicu je priame: Windows verzia Fortnite je odteraz dostupná na Linuxe cez vrstvu kompatibility Proton. Natívna verzia pre Linux neexistuje. Hra sa inštaluje cez Epic Games Launcher.

Fortnite roky na Linuxe vôbec nebežal, hlavne preto, že Epic nepovolil svoj anticheat pod Protonom. Nový Easy Anti-Cheat for Linux v2, ktorý Epic oznámil v októbri, to mení, ale má prísne požiadavky.

## Požiadavky

Zapnuté musia byť Secure Boot, TPM 2.0 aj IOMMU. Kľúče pre Secure Boot musí podpísať distribúcia Linuxu, nie používateľ sám. Hráči musia spustiť aj niekoľko príkazov, ktoré vytvoria súbor nastavení pre GRUB, aby jadro štartovalo s voľbami, ktoré Easy Anti-Cheat v2 očakáva. Postup opisujú stránky podpory Epicu.

Požiadavky majú sťažiť podvádzanie tým, že zaručia štart systému v známom, dôveryhodnom stave. Znamenajú však aj to, že mnohé vlastné alebo staršie inštalácie Linuxu ich nesplnia.

## Ktoré systémy

Správcovia Bazzite, CachyOS, Fedory, Nobara, Omarchy a Ubuntu dali Epicu spätnú väzbu k novému anticheatu. Ubuntu 26.04 LTS a novšie by malo fungovať. Bazzite hneď na druhý deň vydal rýchlu aktualizáciu, aby jeho používatelia požiadavky splnili.

Výnimkou je SteamOS. Nepodporuje Easy Anti-Cheat v2, takže beta nebeží na Steam Decku ani Steam Machine, kým Valve podporu nepridá alebo sa s Epicom nedohodne.

## Prečo na tom záleží

Fortnite patrí k najhranejším hrám sveta a bol jedným z najväčších chýbajúcich titulov pre hranie na Linuxe. Jeho príchod, hoci v bete a s prísnymi požiadavkami, odstraňuje častý dôvod, prečo hráči zostávali na Windows. Môže tiež povzbudiť ďalšie hry s Easy Anti-Cheat, aby ho na Linuxe povolili.

Písali o tom aj [Epic Online Services](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/fortnite-for-linux-is-now-in-beta), 2. decembra 2026
