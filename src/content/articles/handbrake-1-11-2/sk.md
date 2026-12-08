---
title: "HandBrake 1.11.2 opravuje pády pri dvojprechodovom kódovaní"
description: "Aktualizácia opravuje aj WebM na Linuxe a únik pamäte vo viacerých kodéroch."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Študenti filmu strihajú na svojich pracoviskách"
coverCredit: "Foto: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-správy, kreatívne nástroje, video, open source]
date: 2026-06-08 00:15
---

Vyšiel HandBrake 1.11.2, údržbová aktualizácia bezplatného video konvertora, ktorá opravuje pády a úniky pamäte pri dvojprechodovom kódovaní a na Linuxe uľahčuje otváranie súborov WebM. OMG! Ubuntu 7. júna 2026 informoval o vydaní, ktoré aktualizuje stabilnú sériu 1.11.

## Opravy dvojprechodového kódovania

Dvojprechodové kódovanie v prvom prechode video analyzuje a tieto informácie v druhom prechode využije na efektívnejšie rozloženie dát, čo pri cieľovej veľkosti súboru zvyčajne dáva lepšiu kvalitu. Verzia 1.11.2 v ňom opravuje dva problémy:

- Pád pri dvojprechodovom bezstratovom kódovaní kodérom x265
- Únik pamäte pri dvojprechodovom kódovaní kodérmi MPEG-4, MPEG-2, VP9 a FFV1

## WebM na Linuxe

Na Linuxe pribudol WebM do zoznamu podporovaných typov súborov v súbore `.desktop` HandBraku. HandBrake už so súbormi WebM pracovať vedel, no teraz ich možno otvoriť priamo z kontextovej ponuky správcu súborov cez „Otvoriť v HandBrake“. Je to malá zmena, ktorá aplikáciu lepšie zapája do linuxových desktopov.

## Ďalšie zmeny

- Lepšie spracovanie nepodporovaných predvolieb vo Windows a macOS
- Oprava automatického pomenovania zvukových stôp vo Windows
- Aktualizovaný zoznam platných kombinácií ditheringu a kodérov
- Oprava rozloženia kanálov 7.1 pri Core Audio AAC
- Oprava palety titulkov VobSub v súboroch MP4

Vydanie aktualizuje aj pribalené knižnice na FFmpeg 8.0.2 a SVT-AV1 4.1.0. SVT-AV1 je kodér AV1, ktorý používa mnoho nástrojov, a jeho aktualizácie často prinášajú zrýchlenie a lepšiu kvalitu.

## Ako ho získať

HandBrake je bezplatný a otvorený a beží na Windows, macOS (aktuálne zostavenia vyžadujú Apple Silicon) a Linuxe. Aktualizáciu možno stiahnuť zo [stránky vydaní na GitHube](https://github.com/HandBrake/HandBrake/releases/latest) alebo z webu HandBrake. Na Linuxe by ju verzia na Flathube mala dostať v priebehu niekoľkých dní.

Ubuntu 26.04 LTS má vo vlastných repozitároch verziu 1.11.1. OMG! Ubuntu radí používateľom, ktorí HandBrake inštalujú cez App Center, aby zvolili balík deb namiesto neoficiálneho Snapu, ktorý sa neaktualizoval od roku 2019.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/handbrake-update-open-webm-linux), 7. júna 2026
