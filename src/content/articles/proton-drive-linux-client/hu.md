---
title: "Linuxos asztali klienst kap a Proton Drive"
description: "A Proton többi Drive-alkalmazását is adó közös SDK-ra épül."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, alkalmazások, adatvédelem]
date: 2026-06-08 01:15
---

A Proton megerősítette, hogy Linux-asztali klienst készít a Proton Drive-hoz. Az OMG! Ubuntu 2026. június 7-én arról írt, hogy a klienst az alapoktól a cég új, közös szoftverfejlesztő készletére (SDK) építik, megjelenési dátumot vagy béta-ütemtervet azonban nem közöltek.

## Régóta kért alkalmazás

A Proton Drive a Proton végpontok közötti titkosítással működő felhőtárhelye. Hivatalos asztali alkalmazás 2023 júliusa óta van Windowsra és 2023 novembere óta macOS-re, a Linux-felhasználóknak azonban eddig csak a webes alkalmazás jutott. 2026 elején a Proton a nyilvános ütemtervében csak utalt egy linuxos kliensre. Az új bejelentés az első határozott megerősítés, hogy készül.

Az adatvédelemre sokat adó Linux-felhasználók számára a natív kliens hiánya régóta fennálló hiányosság volt. Egy asztali kliens általában szinkronban tart egy helyi mappát a felhővel, amire a webes alkalmazás nem képes.

## Az új SDK

A linuxos kliens egy új SDK-ra épül, amelyet a Proton most a Windows-, macOS-, iOS-, Android- és webes alkalmazásai között oszt meg. A Proton szerint az SDK már a meglévő klienseket is gyorsabbá tette: a feltöltés akár háromszor, a letöltés akár kétszer, a titkosítás akár négyszer gyorsabb lett.

Az SDK MIT licenccel érhető el a GitHubon. TypeScriptet és C#-ot fed le, Kotlin és Swift kötésekkel. A Proton szerint harmadik felek számára még nem alkalmas éles használatra, és külön feltételek vonatkoznak azokra, akik közvetlenül a Proton szolgáltatásaihoz akarnak csatlakozni. Egy nyílt SDK azonban idővel megkönnyítheti, hogy közösségi fejlesztők saját eszközöket építsenek a Proton Drive köré.

## Amit még nem tudunk

A Proton nem közölte, hogyan csomagolják a linuxos klienst, mely disztribúciókat támogat majd, és hogyan működik a szinkronizálás. Ezek a részletek Linuxon sokat számítanak, ahol a felhasználók Flatpak, deb és rpm formátumot várnak, és ahol az asztali környezetek különbözőképpen kezelik a fájlintegrációt.

## Árak

A Proton Drive ingyenes szintje 5 GB titkosított tárhelyet ad, ehhez Proton-fiók kell. A 200 GB-os fizetős csomag havi 3,99 fontba kerül. A Proton [bejelentése](https://proton.me/blog/drive-sdk-june-2026) további részleteket közöl az SDK-ról és a cég terveiről.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/proton-drive-linux-client), 2026. június 8.
