---
title: "EarA ovláda slúchadlá Nothing a CMF na Linuxe"
description: "Open-source aplikácia v GTK4 s CLI nastavuje potlačenie hluku na Nothing Ear (a) a CMF Buds 2."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, zvuk]
date: 2026-10-30 05:15
---

Nová open-source aplikácia EarA umožňuje používateľom Linuxu ovládať slúchadlá Nothing a CMF z počítača bez telefónnej aplikácie. O aplikácii informoval web OMG! Ubuntu 30. októbra 2026 v článku s podpisom Joey Sneddon.

## Čo dokáže

Nothing a jeho lacnejšia značka CMF predávajú bezdrôtové slúchadlá, ktorých nastavenia sa bežne menia cez aplikáciu Nothing X v Androide alebo iOS. EarA prináša mnohé z týchto ovládacích prvkov do Linuxu. Podľa OMG! Ubuntu a stránky projektu dokáže:

- prepínať medzi úrovňami ovládania hluku a aktívneho potlačenia hluku (ANC)
- zapínať a vypínať personalizované ANC, detekciu vloženia do ucha a režim s nízkou latenciou
- nastavovať gestá na podporovaných modeloch
- zobrazovať stav batérie každého slúchadla a puzdra
- používať funkciu Find My Earbuds
- upravovať zvuk 8-pásmovým ekvalizérom, predvoľbami EQ a zvýraznením basov

K dispozícii je aj nástroj pre príkazový riadok pre tých, ktorí uprednostňujú terminál, takže zmeny sa dajú skriptovať, napríklad prepínať režim ANC klávesovou skratkou.

## Podporované slúchadlá

Projekt je na GitHube pod účtom oneydef a otestované sú modely Nothing Ear (a) a CMF Buds 2. Zoznam otestovaných zariadení je v repozitári projektu. Ďalšie modely, ktoré používajú rovnakú rodinu protokolov Bluetooth, by mali fungovať tiež, ale niektoré nastavenia závisia od toho, čo podporuje hardvér daného modelu.

## Inštalácia

EarA je postavená na GTK4, sade nástrojov aplikácií GNOME, takže dobre zapadne do desktopov GNOME, napríklad v Ubuntu. Je dostupná ako Flatpak na Flathube, ako balík DEB pre Ubuntu a ako AppImage. AppImage je len pre 64-bitové počítače x86.

## Alternatívy

EarA nie je jedinou možnosťou. OMG! Ubuntu upozorňuje na Budslink, tiež na Flathube, ktorý okrem slúchadiel Nothing a CMF podporuje aj modely Apple, Samsung, Google, Redmi, OnePlus a ďalších. EarA sa sústreďuje na jednu rodinu slúchadiel a snaží sa pokryť jej nastavenia do väčšej hĺbky.

## Prečo je to dôležité

Bezdrôtové slúchadlá sa čoraz viac spoliehajú na telefónne aplikácie aj pri základných nastaveniach, takže používatelia Linuxu na desktope majú menej možností. Samotný zvuk cez Bluetooth v Linuxe funguje, ale funkcie ako režimy potlačenia hluku či predvoľby ekvalizéra zvyčajne vyžadujú aplikáciu výrobcu. Komunitné projekty ako EarA, ktoré zisťujú, ako slúchadlá komunikujú s aplikáciou, túto medzeru zapĺňajú. Kto používa slúchadlá Nothing alebo CMF s linuxovým notebookom, môže meniť režimy a kontrolovať batériu bez telefónu.

Písali o tom aj [EarA na Flathube](https://flathub.org/en/apps/io.github.oneydef.eara).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/cmf-nothing-earbuds-linux-companion-app), 30. októbra 2026
