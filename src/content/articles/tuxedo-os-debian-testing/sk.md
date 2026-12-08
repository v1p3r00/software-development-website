---
title: "TUXEDO OS prechádza z Ubuntu na Debian Testing"
description: "Distribúcia výrobcu notebookov, ktorá vznikla v roku 2022, opúšťa základ Ubuntu LTS."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, notebooky]
date: 2026-07-08 02:15
---

TUXEDO Computers presúva svoju linuxovú distribúciu TUXEDO OS z Ubuntu na Debian Testing. Nemecký výrobca notebookov zmenu oznámil 7. júla 2026 a OMG! Ubuntu o nej informoval v ten istý deň. Nový základ bude trvalý, takže z TUXEDO OS sa stane priebežne aktualizovaná distribúcia namiesto sledovania dlhodobých vydaní Ubuntu.

## Prečo TUXEDO odchádza od Ubuntu

TUXEDO OS vznikol v roku 2022 na základe Ubuntu LTS s prostredím KDE Plasma a vlastnými ovládačmi a nástrojmi firmy pre jej hardvér. Aby mohol ponúkať novší desktopový softvér, TUXEDO používal „hybridný“ prístup a spätne prenášal balíky, napríklad framework Qt, na starší základ Ubuntu. Podľa oznámenia je to čoraz ťažšie udržiavať a môže to pokaziť softvér z vlastných repozitárov Ubuntu. TUXEDO OS stále obsahuje Plasma 6.5, hoci Plasma 6.7 už vyšla.

Firma uviedla aj výhrady k smerovaniu Canonicalu:

- Balíky Snap: podľa TUXEDO je čoraz ťažšie udržať systém balíkov Snap mimo operačného systému. Canonical presadzuje Snapy a balíky DEB ustupujú do úzadia.
- Umelá inteligencia: TUXEDO považuje plán Canonicalu v oblasti AI, predstavený na Ubuntu Summit, za nedostatočne transparentný.
- Bezpečnostné aktualizácie: podľa firmy sa opravy k používateľom dostávajú pomalšie, než je nutné.
- Správa: Debian riadi komunita, nie jedna firma.

Podľa oznámenia TUXEDO OS prechodom na Debian získa podstatne viac nezávislosti a zároveň zníži náročnosť práce. TUXEDO krok spája s dôrazom na digitálnu suverenitu svojich zákazníkov.

## Čo sa mení pre používateľov

Keďže Ubuntu samo vychádza z Debianu, každodenné používanie zostane známe. Softvér sa stále inštaluje cez apt, v KDE Discover alebo z príkazového riadka, a balíky DEB fungujú ďalej.

Viditeľné zmeny však sú. Predvoleným súborovým systémom bude namiesto ext4 Btrfs a nástroj Snapper, ktorý vyvíja SUSE, bude pri aktualizáciách balíkov robiť automatické snímky, takže chybnú aktualizáciu bude možné vrátiť.

Existujúce inštalácie sa nedajú previesť. Podľa TUXEDO neexistuje bezpečný spôsob, ako zmeniť systém Ubuntu na Debian, a preto bude potrebná čistá inštalácia. Kto chce zostať pri Ubuntu, dostane cestu na prechod na Kubuntu 26.04.

## Čo bude ďalej

Beta verzia TUXEDO OS na báze Debianu sa plánuje v najbližších týždňoch. Návod na prechod vyjde dlho pred finálnym vydaním, ktorého dátum zatiaľ nie je známy. TUXEDO sľúbil podrobnosti o stratégii jadra, podpore hier, prepracovanom vzhľade a predinštalovanom softvéri v ďalších príspevkoch na blogu.

## Prečo je to dôležité

TUXEDO patrí k mála výrobcom počítačov, ktorí dodávajú vlastnú linuxovú distribúciu. Jeho krok posilňuje kritiku stratégie Snap od Canonicalu zo strany časti linuxovej komunity a ukazuje, aké ťažké je udržať rýchlo sa vyvíjajúci desktop KDE na pomaly sa meniacom základe LTS.

Písali o tom aj [TUXEDO Computers](https://www.tuxedocomputers.com/en/A-new-foundation-for-TUXEDO-OS-Switching-to-Debian.tuxedo).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/slug-tuxedo-os-debian-rebase), 8. júla 2026
