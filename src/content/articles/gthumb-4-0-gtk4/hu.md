---
title: "GTK4-re írták át a gThumb 4.0-t"
description: "A képnézegető most Vala nyelven készül, libadwaita felületet és a modern GNOME fájlválasztót használja."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-09-29 06:15
---

Stabil lett a gThumb 4.0, a linuxos képnézegető és -rendező, miután teljesen átírták GTK4-re és libadwaitára, valamint Vala programozási nyelvre. Az új verzió szinte új alkalmazásnak tűnik, modernebb, GNOME-stílusú felülettel és több új funkcióval. Az OMG! Ubuntu 2026. szeptember 29-én számolt be a kiadásról.

## Új külső

A felületen nagyobb a térköz, a gombok, eszköztárak és feliratok könnyebben olvashatók. Néhány vezérlő, például a nagyítás, most a kép fölött lebeg, nem külön sávban. GNOME alatt a gThumb a modern, ikonbélyegképes fájlválasztót használja. A háttérben az újabb könyvtárverziók a teljesítményt is javítják. Az átírt változat alfáját 2026 májusában mutatták meg először.

## Új funkciók

A szerkesztő kitakaró eszközt kapott, amellyel elrejthetők a kép részei. A gThumb már támogatja az animált WebP és PNG fájlokat, és JPEG XL formátumba is tud menteni. A nézőben működnek az érintőpad-gesztusok: vízszintes húzással lehet képet váltani, csippentéssel nagyítani. Az egér oldalsó gombjai is lapoznak a képek között.

Kisebb változások: áttűnés a diavetítésekben, gyorsítótárazott metaadatok, képkockasebesség és mintavételi frekvencia a videók metaadataiban, név szerint rendezett címkék, gyors átméretező algoritmus nagy képekhez és videóléptetés a fel és le nyíllal.

## Eltávolított funkciók

Néhány régebbi eszköz nem került be a 4.0-ba. Eltávolították a webes albumokat, az indexképlapot és a duplikált képeket kereső eszközt. Akik ezekre építenek, egyelőre megtarthatják a régi verziót.

## Telepítés

A forráskód a projekt GitLab oldaláról, a gitlab.gnome.org-ról érhető el. A beszámoló idején a nem hivatalos Flathub és Snap csomagokat még nem frissítették. Egy külső PPA csomagokat kínál az Ubuntu 26.04 LTS-hez. Az Ubuntu 26.10 még nem tartalmazza a 4.0-t, így a `sudo apt install gthumb` továbbra is a GTK3-as változatot telepíti.

## A nagyobb kép

A gThumb része annak a folyamatnak, amelyben a linuxos fotóeszközök modern eszközkészletekre váltanak. A Shotwellt is átírják GTK4-re, a KDE pedig új Photos alkalmazást készít, amely a Gwenview helyére lép. A GNOME felhasználóknak a gThumb 4.0 az egyik régi képrendezőt hozza összhangba a mai GNOME alkalmazások kinézetével.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/gthumb-4-0-improved-ui), 2026. szeptember 29.
