---
title: "VLC 3.0.24 opravuje viac ako 130 chýb"
description: "VideoLAN ho označuje za najväčšie bezpečnostné vydanie a pridáva aj dekódovanie ATRAC3 a ATRAC9."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, zraniteľnosti]
date: 2026-09-30 02:15
---

VideoLAN vydal VLC 3.0.24, ktorý označuje za doteraz najväčšie bezpečnostné vydanie prehrávača, s viac ako 130 bezpečnostnými opravami vo VLC a v pribalených knižniciach. Aktualizácia prináša aj veľký skok vo verzii FFmpeg a podporu nových formátov. OMG! Ubuntu o vydaní informoval 29. septembra 2026.

## Bezpečnostné opravy

Podľa Betanews chyby našli externí bezpečnostní výskumníci a automatizovaný testovací projekt OSS-Fuzz od Googlu. Podľa Jeana-Baptistu Kempfa, prezidenta VideoLAN, je väčšina chýb v praxi ťažko zneužiteľná, no nie všetky sú neškodné, a preto odporúča aktualizovať. VLC otvára súbory z mnohých nedôveryhodných zdrojov, takže chyby v dekodéroch a demuxeroch môžu byť nebezpečné, ak používateľ prehrá zámerne upravený súbor.

## Nové funkcie

VLC 3.0.24 aktualizuje pribalený FFmpeg z verzie 4.4 na 8.1.2, čím pribúda podpora formátu Samsung APV. Teraz dekóduje zvuk ATRAC3 a ATRAC9 a zobrazuje skryté titulky CEA-708 v súboroch MP4. Streamovanie získava režim SRT listener a vstup aj výstup RIST cez librist v profiloch Main a Simple. SFTP dostáva možnosti overenia verejným kľúčom, titulky WebVTT sa zlepšili a VLC dokáže rozpoznať jazyk titulkov z názvov súborov a metadát.

Ďalšie zmeny zahŕňajú názov modelu Chromecast v zozname zariadení, vypnutý HEVC na pôvodnom Chromecaste, škálovanie Super Resolution na GPU Moore Threads a opravu pomalého prvého spustenia po zmene letného času. Starý zásuvný modul NPAPI pre prehliadače bol odstránený a kontrola aktualizácií teraz používa kľúč RSA-4096.

## Ako aktualizovať

Oficiálne inštalátory sú k dispozícii pre Windows a macOS. Na Linuxe je najnovším buildom oficiálny balík snap, ktorý sa dá nainštalovať z App Center alebo príkazom `sudo snap install vlc`. VLC je aj na Flathube ako neoficiálny záznam a toto vydanie pridáva podporu zostavenia Flatpak. Ubuntu 26.10 obsahuje 3.0.24 ako balík Debian. PPA s VLC na Launchpade sú väčšinou zastarané.

## Prečo je to dôležité

VLC zostáva jedným z najpoužívanejších prehrávačov na počítačoch a vetva 3.0 je stále stabilnou verziou, kým sa vyvíja VLC 4. Vydanie s toľkými opravami je dobrým dôvodom skontrolovať, či sú aktuálne všetky inštalácie vrátane kópií na zdieľaných alebo starších počítačoch.

Písali o tom aj: [Betanews](https://betanews.com/article/vlc-3-0-24-fixes-130-security-flaws/)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/vlc-major-security-update), 30. septembra 2026
