---
title: "Aplikácia GeForce NOW pre Linux opustila betu"
description: "Po siedmich mesiacoch Nvidia oficiálne podporuje Ubuntu 24.04 LTS a novšie a ponúka repozitár Flatpak."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, linux, hry, aplikácie]
date: 2026-08-13 18:45
---

Natívna aplikácia GeForce NOW od Nvidie pre Linux opustila betaverziu. Po siedmich mesiacoch verejného testovania je klient na cloudové hranie stabilným vydaním s oficiálnou podporou Ubuntu 24.04 LTS a novších, informoval OMG! Ubuntu 13. augusta 2026. Nvidia začala aplikáciu šíriť aj cez vlastný repozitár Flatpak.

## Čo GeForce NOW robí

GeForce NOW streamuje hry pre PC z dátových centier Nvidie, takže hráči dostanú výkon grafických kariet GeForce RTX vrátane ray tracingu a DLSS bez toho, aby hardvér vlastnili. Ponuka pokrýva viac ako 4 500 titulov pre PC, ktoré už používatelia vlastnia napríklad na Steame. Pred touto aplikáciou museli používatelia Linuxu hrať cez prehliadač s menej funkciami.

## Zo súboru .bin na Flatpak

Počas bety Nvidia ponúkala aplikáciu len ako inštalátor .bin. Teraz existuje samostatný repozitár Flatpak a aplikáciu možno nainštalovať pre konkrétneho používateľa ako com.nvidia.geforcenow príkazom flatpak. Balenie do Flatpaku uľahčuje inštaláciu a aktualizácie na mnohých distribúciách, hoci Nvidia oficiálne menuje iba Ubuntu.

Podľa Nvidie viedla spätná väzba komunity počas bety k zlepšeniu výkonu, stability a celkového vyladenia. Niektoré zmeny na strane serverov sa týkajú všetkých platforiem. Podľa Nvidie optimalizácie DLSS Frame Generation spôsobujú, že streamované hry reagujú svižnejšie, aj pri 60 a 120 snímkach za sekundu.

## Limity bezplatnej úrovne

Bezplatná úroveň s reklamami má obmedzenia. Ponúka len asi 2 000 hier, bez ray tracingu, s reláciami najviac na hodinu a s maximálnym rozlíšením 1080p. Platené úrovne odomknú viac hier, dlhšie relácie a vyššie rozlíšenie aj snímkovú frekvenciu.

## Háčik pre majiteľov kariet Nvidia

Nvidia odporúča používateľom s grafickými kartami Nvidia spúšťať aplikáciu v relácii Xorg. To je problém na najnovšom Ubuntu. Ubuntu 26.04 LTS so štandardným prostredím GNOME už reláciu Xorg neponúka, takže títo používatelia tam radu Nvidie bez ďalšieho nastavovania nedokážu dodržať.

## Prečo na tom záleží

Hranie na Linuxe rýchlo rastie vďaka Protonu od Valve a Steam Decku, no niektoré populárne online hry stále nebežia pre systémy proti podvádzaniu. Cloudové streamovanie tento problém obchádza, pretože hra beží na serveroch Nvidie s Windows. Stabilný, oficiálne podporovaný klient robí z GeForce NOW vážnejšiu možnosť pre hráčov na Linuxe, ktorí chcú hrať tieto hry alebo majú starší hardvér.

Písali o tom aj [Linuxiac](https://linuxiac.com/geforce-now-linux-app-exits-beta-adds-flatpak-repository/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/nvidia-geforce-now-linux-stable), 13. augusta 2026
