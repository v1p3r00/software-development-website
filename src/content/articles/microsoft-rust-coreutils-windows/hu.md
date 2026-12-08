---
title: "Natívan Windowsra hozza a Rust Coreutilst a Microsoft"
description: "A csomagban a uutils coreutils, a findutils és egy GNU-kompatibilis grep található."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, fejlesztés]
date: 2026-06-10 19:45
---

A Microsoft kiadta a Coreutils for Windowst, egy csomagot, amely WSL nélkül hozza el Windowsra a megszokott, Linux-stílusú parancssori eszközöket. Az OMG! Ubuntu 2026. június 10-én számolt be a kiadásról, amelyet a Microsoft a Build 2026 fejlesztői konferencián jelentett be.

## A uutilsra építve

A csomag a uutilsra épül, a GNU coreutils Rust nyelven újraírt változatára. Az Ubuntu már átvette a uutilst a legutóbbi kiadásaiban, bár egyes összetevőkhöz továbbra is a GNU coreutilst szállítja. A Microsoft csomagja egyetlen bináris, amely egyesíti a uutils coreutilst, a uutils findutilst és egy GNU-kompatibilis grepet.

Olyan mindennapi parancsokat tartalmaz, mint a `cat`, a `cp`, az `ls`, a `mv` és az `uptime`. A csak POSIX-funkciókra épülő parancsok, például a `chmod`, a `chown` és a `kill` kimaradtak, mert a Windows másként kezeli a jogosultságokat és a folyamatjelzéseket.

## Nincs szükség Linux-rétegre

A Coreutils for Windows nem használja a Windows Subsystem for Linuxot vagy más kompatibilitási réteget. Az eszközök natívan települnek, és közvetlenül a Parancssorban és a PowerShellben futnak. A Microsoft célja, hogy a fejlesztők ugyanazokat a parancsokat, kapcsolókat és csővezetékeket használhassák Windowson, Linuxon, macOS-en, WSL-ben és konténerekben.

Ez fontos azoknak a fejlesztőknek, akik minden platformon működő build-szkripteket vagy dokumentációt írnak. Eddig a Windows-felhasználóknak WSL, Git Bash, Cygwin vagy hasonló eszköz kellett ugyanezekhez a parancsokhoz.

## Telepítés

A csomag a `winget install Microsoft.Coreutils` paranccsal telepíthető. Egy önálló .exe fájl is letölthető a projekt GitHubos kiadásai közül, 2026.5.29-es verzióval.

## Fenntartások

Egyes parancsok ütköznek a CMD vagy a PowerShell azonos nevű beépített parancsaival, például az `ls` és a `cat`, amelyeket a PowerShell már a saját parancsmagjaihoz rendel. A viselkedés a Linuxtól is eltérhet a sorvégek különbségei, a POSIX-jelzések hiánya és a jogosultságkezelés miatt. A Microsoft a GitHubon kompatibilitási táblázatot közöl, amely megmutatja, hogyan viselkedik az egyes parancs az egyes shellekben.

## WSL-konténerek

Ugyanazon a konferencián a Microsoft bejelentette a WSL-konténereket is, amelyekkel Docker Desktop, Podman vagy hasonló eszközök nélkül futtathatók Linux-konténerek Windowson. A két bejelentés együtt azt mutatja, hogy a Microsoft kényelmesebb otthont akar teremteni Windowson azoknak a fejlesztőknek, akik idejük nagy részét Linux-eszközökben töltik.

A projekt kódja a [GitHubon](https://github.com/microsoft/coreutils) érhető el.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/microsoft-release-windows-coreutils), 2026. június 10.
