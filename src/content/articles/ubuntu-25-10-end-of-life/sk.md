---
title: "Ubuntu 25.10 prestáva dostávať bezpečnostné aktualizácie 9. júla"
description: "Používatelia môžu prejsť priamo na Ubuntu 26.04 LTS."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-07-05 21:15
---

Podpora Ubuntu 25.10 „Questing Quokka“ končí 9. júla 2026. Po tomto dátume Canonical prestane vydávať bezpečnostné a opravné aktualizácie, pripomenul 5. júla OMG! Ubuntu. Kto ho ešte používa, mal by prejsť na Ubuntu 26.04 LTS „Resolute Raccoon“.

## Prečo je podpora taká krátka

Ubuntu má dva druhy vydaní. Verzie s dlhodobou podporou (LTS) vychádzajú každé dva roky v apríli a na desktope dostávajú päť rokov štandardných aktualizácií a ďalších päť s predplatným Ubuntu Pro. Priebežné vydania ako 25.10 vychádzajú medzi nimi, v apríli a októbri, a podporované sú len približne deväť mesiacov. Slúžia ako skúšobný priestor pre nové funkcie, ktoré sa neskôr dostanú do ďalšieho LTS.

Ubuntu 25.10 vyšlo v októbri 2025. Jeho nástupca v rade priebežných vydaní, Ubuntu 26.10, má vyjsť v októbri 2026.

## Čo koniec podpory znamená v praxi

Podľa OMG! Ubuntu sa pri konci podpory nedeje nič dramatické a nainštalovaný systém funguje ďalej. Zastaví sa však prísun aktualizácií cez apt. To má niekoľko dôsledkov:

- Žiadne ďalšie bezpečnostné opravy jadra, systémových knižníc ani aplikácií z archívu Ubuntu. Nové zraniteľnosti zostanú otvorené.
- Externí dodávatelia, PPA a externé repozitáre APT často ukončia podporu vydaní, ktorým skončila podpora.
- Canonical časom presunie repozitár balíkov vydania na archívny server, čo pokazí bežné príkazy apt, kým sa nezmenia zdroje.
- Snap aplikácie ako Firefox sa ešte nejaký čas aktualizujú, no snapd, ktorý ich spúšťa, sa sám aktualizuje cez apt. Novšie verzie snapov preto časom nemusia na starom základe fungovať.

## Ako aktualizovať

Podľa OMG! Ubuntu môžu používatelia 25.10 prejsť priamo na Ubuntu 26.04 LTS. Aktualizácia je k dispozícii od mája 2026. Na desktope sa zvyčajne spúšťa zo Správcu aktualizácií, ktorý zobrazí upozornenie, keď je k dispozícii nové vydanie. Na serveri alebo v termináli je štandardným nástrojom do-release-upgrade.

Pred aktualizáciou je rozumné zálohovať osobné súbory, nainštalovať všetky čakajúce aktualizácie pre 25.10 a vypnúť externé repozitáre, čo nástroj na aktualizáciu zvyčajne urobí automaticky.

## Prečo je to dôležité

Prevádzka operačného systému bez bezpečnostných aktualizácií je skutočné riziko na každom počítači pripojenom na internet. Prechod z priebežného vydania na LTS má aj praktický prínos: 26.04 bude dostávať aktualizácie do roku 2031, takže tí, ktorí uprednostňujú stabilitu pred najnovšími funkciami, nebudú musieť roky znova aktualizovať.

Písali o tom aj [OMG! Ubuntu: aktualizácia na Ubuntu 26.04 LTS je dostupná](https://www.omgubuntu.co.uk/2026/05/ubuntu-2604-lts-upgrade-now-available).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-2510-eol-july-9-2026), 5. júla 2026
