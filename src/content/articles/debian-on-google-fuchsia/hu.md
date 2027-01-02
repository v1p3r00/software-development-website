---
title: "Teljes Debian asztal fut a Google Fuchsia rendszerén egy kísérleti projektben"
description: "Egy független projekt módosítás nélküli Debian programokat indít a Fuchsián, köztük a Firefoxot és a Chromiumot. Emulátorban fut, PC-n te is kipróbálhatod."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, open-source]
date: 2027-01-02 07:13
image: /articles/debian-on-google-fuchsia/share-hu.jpg
---

A Debian-On-Fuchsia nevű nyílt forráskódú projekt hagyományos Debian programokat futtat grafikus asztallal a Fuchsián, a Google saját operációs rendszerén. A Phoronix 2026. december 31-én írt róla. A projekt kísérleti, és sem a Google-höz, sem a hivatalos Debianhoz nincs köze.

A Fuchsia nem Linux kernelre épül. A Google saját kernele, a Zircon van alatta, ezért a linuxos programok alapesetben nem indulnak el rajta.

## A réteg, amely lehetővé teszi

A kulcs a Starnix, a Fuchsia egyik összetevője, amellyel módosítatlan linuxos programok futtathatók. Ha egy program a Linux kerneltől kér valamit, például megnyitna egy fájlt, a kérést a Starnix kapja meg, és a Fuchsia saját eszközeivel oldja meg.

A projekt erre a rétegre egy teljes Debian rendszert tesz, konténerben. A GitHub-oldal így foglalja össze a célt: „Módosítatlan Debian felhasználói környezet futtatása grafikusan a Fuchsián.” A felhasználói környezet minden, ami a kernel fölött van: a parancsok, a programkönyvtárak, az asztal és az alkalmazások.

## Mi működik

A projekt oldala szerint ezek már mennek:

- a Debian a megszokott systemd szolgáltatáskezelővel indul
- grafikus asztal Xorg szerverrel, ablakkezelővel és terminállal
- csomagok telepítése az `apt install` paranccsal
- böngészés Firefoxszal vagy Chromiummal
- hang a Fuchsia hangmeghajtóján keresztül
- távoli belépés SSH-val

A Phoronix egy játékról is mutat képernyőképet. Van változat a szokásos 64 bites PC-khez és Arm processzorokhoz is. A leírás nem közöl részletes sebességadatokat, az ismert hibákról pedig külön fejlesztői dokumentumot ajánl.

## Hogyan próbálhatod ki

Nem kell hozzá fuchsiás eszköz. A projekt kész csomagot ad a QEMU emulátorhoz. Debianon vagy Ubuntun telepíted a QEMU-t, letöltöd a legújabb kiadás archívumát, kicsomagolod, és elindítod a mellékelt szkriptet. A kód MIT licencű.

Csak a saját gépeden futtasd. A konténer felhasználóneve és jelszava nyilvános, és a privát SSH-kulcs is ott van a tárolóban. A leírás figyelmeztet, hogy ez „csak localhoston biztonságos”. Ne nyisd meg a portját a hálózat felé, és ne tegyél bele személyes adatot.

## A Linux nélküli Debian régi ötlet

A Debiant Linux disztribúcióként ismerjük, de más kernellel is készült belőle változat. A Debian GNU/kFreeBSD a FreeBSD kernelét használta, a Debian GNU/Hurd pedig a GNU projekt Hurd rendszerén fut. Ezekhez a csomagokat újra kellett fordítani egy másik rendszerre. A Debian-On-Fuchsia más úton jár: ugyanazokat a csomagokat használja, mint egy linuxos gép, a fordítást pedig a Starnixra bízza.

A Fuchsia leginkább a Google Nest Hub okoskijelzőiről ismert. A Google nem kínálja asztali rendszerként a nagyközönségnek, és ezen ez a projekt sem változtat.

## Mit jelent ez neked

Mindennapi munkára továbbra is a linuxos Debian az ésszerű választás. Az emulátor és a kompatibilitási réteg lassít és hibákat okozhat, hosszú távú támogatást pedig itt senki nem ígér.

Akkor hasznos, ha fejlesztőként a Fuchsiával ismerkednél. Megmutatja, mennyi valódi programot bír már el a Starnix. A böngésző kemény próba, mert sok kernelfunkciót használ.

Akkor is érdekes lehet, ha konténerekkel vagy kompatibilitási rétegekkel dolgozol. Hasonló elven működött a Windows Subsystem for Linux első változata, amely a linuxos kéréseket a Windows kernelnek fordította le. Ha kísérleteznél, szánj rá egy estét egy tartalék gépen, a hibákat pedig jelezd a GitHubon.

Forrás: [Phoronix](https://www.phoronix.com/news/Debian-On-Fuchsia), [GitHub](https://github.com/flamecoals/debian-on-fuchsia)
