---
title: "Myna néven helyi beszédfelismerő eszközt tesztel az Ubuntu"
description: "A kísérleti diktálóeszköz motorja és modelljei Snapként, a beállítóprogram PPA-ból érhető el."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, AI]
date: 2026-09-24 06:45
---

A Canonical a Myna nevű kísérleti beszédfelismerő eszközt teszteli Ubuntuhoz, amely a mesterségesintelligencia-modelleket teljes egészében a felhasználó gépén futtatja. A diktálás önkéntes, és a felvett hang soha nem hagyja el az eszközt. Az OMG! Ubuntu kipróbálta az eszközt, és 2026. szeptember 24-én közzétette a telepítés lépéseit.

## Mit csinál a Myna

A Myna gyorsbillentyűvel indítható diktálást ad az alkalmazásokba. Ébresztőszó, például hey myna még nincs. Az Ubuntu 26.10-en egy előre telepített GNOME Shell bővítmény kis képernyős kijelzőt mutat diktálás közben, Default és Vumeter stílussal. Az Ubuntu 24.04 LTS-en és 26.04 LTS-en asztali értesítések jelzik az állapotot. Az első változat a Waylanden futó GNOME-ot célozza, de a Myna asztali környezettől független technológiaként készül.

Az OMG! Ubuntu szerint a modellek teljesen helyben, az eszközön futnak, a felvett klipek pedig nem hagyják el a gépet, és nem is tárolódnak rajta.

## Három modell közül lehet választani

A Snap Store-ban három beszédfelismerő modell érhető el: az OpenAI Whispere, az Nvidia Parakeetje és az Alibaba FunASR-je. Az OMG! Ubuntu tesztjében a Parakeet pontosabb volt, a Whisper gyorsabbnak tűnt, de hajlamos volt az azonos hangzású szavak összekeverésére. A Parakeet 25 nyelvet támogat. Minden modellhez 1-2 GB szabad lemezhely kell. A kisebb változatok gyengébb hardveren gyorsabbak, a nagyobbak pontosabbak.

## Hogyan lehet kipróbálni

A Mynát a Canonical Desktop Team PPA-ja és a Snap Store edge csatornája terjeszti. A lépések: hozzá kell adni a `ppa:canonical-desktop-team/myna` tárolót és telepíteni a `myna-config` csomagot, engedélyezni a kísérleti felhasználói démonokat a `sudo snap set system experimental.user-daemons=true` paranccsal, telepíteni a klienst a `sudo snap install myna --edge` paranccsal, majd egy modellt, például `sudo snap install myna-parakeet --edge`.

Az OMG! Ubuntu figyelmeztet, hogy a Myna még nem stabil, így aki kipróbálja, ne várja, hogy minden hibátlanul működjön. Egy ismert hiba, hogy a diktálás elveszhet, ha a fókusz elhagyja a szövegmezőt.

## Miért fontos

A diktálás régóta hiányzik a linuxos asztalról a beépített hangbevitelt kínáló Windowshoz és macOS-hez képest. A helyben futó modellek választ adnak a felhőalapú diktálószolgáltatásokkal járó adatvédelmi aggályokra. Ha a Myna kiforrja magát, azoknak is segíthet, akik nehezen tudnak gépelni.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-myna-ai-install), 2026. szeptember 24.
