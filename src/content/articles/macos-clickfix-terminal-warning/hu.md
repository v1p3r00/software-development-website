---
title: "Figyelmeztet a macOS Tahoe 26.4 a veszélyes Terminal-parancsok előtt"
description: "Az Apple a ClickFix támadások ellen vezette be."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, Apple, adathalászat]
date: 2026-03-31 15:45
---

Az Apple a macOS Tahoe 26.4-ben figyelmeztetéssel bővítette a Terminált, amely blokkolhatja a veszélyesnek tűnő beillesztett parancsokat. A funkció a ClickFix támadások ellen irányul, egy olyan social engineering trükk ellen, amelyben az áldozatot ráveszik, hogy maga illesszen be és futtasson kártékony parancsokat. A Help Net Security 2026. március 31-én számolt be a változásról, miután felhasználók képernyőképeket osztottak meg a Redditen és az X-en.

## Mit látnak a felhasználók

Ha a Terminál gyanús beillesztést észlel, azt az üzenetet mutatja, hogy lehetséges kártevő, a beillesztés blokkolva, valamint megnyugtatja a felhasználót, hogy a Mac nem sérült. Az Apple nem tett közzé támogatási leírást a funkcióról, így nem világos, hogyan működik az ellenőrzés, és mely parancsok váltják ki. Egyes felhasználók szerint nem jelez mindent, amit az internetről másolnak.

## Hogyan működik a ClickFix

A ClickFix a hamis „Fix It” (javítsd ki) felszólításokról kapta a nevét. Ezek akkor jelennek meg, amikor valaki egy weboldalt vagy dokumentumot olvas, vagy egy online megbeszéléshez csatlakozik, és azt állítják, hogy valami nem működik. A javításhoz az áldozatnak egy parancsot kell kimásolnia és lefuttatnia, Windowson gyakran PowerShellben, Macen a Terminálban. A parancs kártevőt tölt le. Mivel a felhasználó kézzel futtatja, sok olyan ellenőrzést megkerül, amelyet a böngészők a letöltött fájlokon végeznek.

A változatok ugyanezeket a lépéseket emberi ellenőrzésnek, CAPTCHA-nak vagy biztonsági frissítésnek álcázzák. A technika Windowson indult, azóta macOS-re is átdolgozták, ahol a támadók jelszavakat, böngészőadatokat és kriptotárcákat lopó programok telepítésére használják.

## Gyorsan terjedő fenyegetés

Az ESET biztonsági cég szerint a ClickFix támadások száma 2025 első felében több mint 500 százalékkal nőtt, így az adathalászat után a második leggyakoribb támadási móddá vált. A trükk azért működik, mert az áldozatból telepítőt csinál: nem kell hozzá sebezhetőség, csak meggyőző utasítások.

## Miért fontos

A Terminált a legtöbb Mac-felhasználó ritkán nyitja meg, ezért egy hirtelen felszólítás, hogy illesszen be oda valamit, intő jel, amelyet a támadók próbálnak elrejteni. A beillesztés pillanatában megjelenő beépített figyelmeztetés éppen ott emel akadályt, ahol a támadás a felhasználón múlik. Nem fog minden esetet megállítani, különösen ha a támadók úgy módosítják parancsaikat, hogy elkerüljék az észlelést, de megdrágítja a jelenleg egyik leggyakoribb technikát.

A legegyszerűbb tanács változatlan: egyetlen valódi weboldal, megbeszélő eszköz vagy CAPTCHA sem kéri, hogy másoljon be egy parancsot a Terminálba vagy a PowerShellbe.
Erről írt még: [Az ESET ClickFix-jelentése, a Help Net Securityn](https://www.helpnetsecurity.com/2025/06/26/clickfix-attacks-fakecaptcha-eset-report/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/apple-macos-clickfix-attacks-terminal-warning/), 2026. március 31.
