---
title: "Nová revízia Raspberry Pi 4 delí RAM do dvoch čipov"
description: "Zmena má vyvážiť drahnúce pamäte."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Jednodoskový počítač Raspberry Pi 4"
coverCredit: "Foto: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-správy, hardvér, Raspberry Pi]
date: 2026-02-05 19:15
---

Raspberry Pi potichu uviedol novú verziu Raspberry Pi 4 Model B, ktorá namiesto jedného čipu RAM rozdeľuje pamäť na dva. OMG! Ubuntu o zmene informoval 5. februára 2026 na základe oznámenia Raspberry Pi o zmene produktu, o ktorom ako prvý písal Notebookcheck. Nová doska potrebuje aktualizovaný firmvér a staršie obrazy operačných systémov na nej nenaštartujú.

## Čo sa zmenilo

Staršie dosky Pi 4 majú jeden pamäťový čip LPDDR4 na hornej strane. Nová verzia s revíziou dosky 13a pridáva druhý čip LPDDR4 na spodnú stranu a niekoľko pasívnych súčiastok sa presunulo. Podľa oznámenia má úprava zlepšiť flexibilitu dodávateľského reťazca a efektivitu výroby. Pri vysokých cenách RAM môžu byť dva menšie čipy o niečo lacnejšie ako jeden väčší s rovnakou celkovou kapacitou. Oznámenie spomína aj spájkovací postup, pri ktorom sa súčiastky s vývodmi cez otvory spájkujú naraz so súčiastkami na hornej strane.

Výkon sa nemení. Procesor BCM2711 má 32-bitové pamäťové rozhranie, takže priepustnosť zostáva rovnaká. Podľa OMG! Ubuntu ide o fyzické rozdelenie, nie logické.

## Háčik s firmvérom

Nová doska funguje s oficiálnym príslušenstvom a doskami HAT a mal by na nej bežať každý operačný systém, ktorý podporuje Pi 4. Potrebuje však novší zavádzač. Starší firmvér vrátane verzií na existujúcich obrazoch, napríklad Ubuntu, RAM na novej doske nevidí. Vtedy bliká zelená LED a doska nenaštartuje.

Riešením je nahrať najnovší Raspberry Pi OS na SD kartu a spustiť bežnú aktualizáciu rpi-eeprom, ktorá nainštaluje zavádzač pieeprom-2026-01-09.bin alebo novší. Potom sa dajú používať aj iné systémy.

## Ako dosky rozlíšiť

Novú verziu prezradí veľký štvorcový čip RAM na spodnej strane dosky. Na novú verziu poukazuje aj nápis "© 2025" pri procesore na prednej strane, dátum však označuje revíziu hardvéru, nie dátum výroby.

## Súvislosti

Zmena prichádza týždeň po tom, čo Raspberry Pi oznámil zdraženie Pi 4, Pi 5 a modulov Compute Module pre rastúce ceny pamätí. Pre kupujúcich je nová doska s aktuálnym firmvérom priamou náhradou, kto však má pripravené SD karty pre staršie dosky, mal by ich pred výmenou aktualizovať.
Písali o tom aj: [Notebookcheck](https://www.notebookcheck.net/Raspberry-Pi-relaunching-Raspberry-Pi-4-Model-B-with-new-version.1220501.0.html)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/raspberry-pi-4-rev-1-5-dual-ram), 5. februára 2026
