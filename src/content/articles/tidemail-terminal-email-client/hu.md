---
title: "Nyílt forrású, terminálban futó levelezőprogram a TideMail"
description: "Egy osztott nézetben mutatja a fiókokat, címkéket, leveleket és az olvasóablakot, billentyűzettel és egérrel is."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-12-05 04:15
---

A TideMail egy új, nyílt forráskódú levelezőprogram, amely a terminálban fut. Go nyelven írta Allie Bayless, aki az OMG! Ubuntu szerint az 1980-as években az eredeti SimCity fejlesztőcsapatában dolgozott. Joey Sneddon 2026. december 4-én tesztelte az OMG! Ubuntun, és szerinte a program meggyőzően érvel amellett, hogy egyáltalán terminálban levelezzünk.

## Modern elrendezés szöveges módban

A TideMail osztott ablakos elrendezést használ: fiókok, címkék, üzenetlista és olvasópanel egymás mellett. Sneddon szerint teljesen billentyűzetről használható, de az egeret is támogatja. Több fiókot kezel, közös bejövő mappával és fiókonkénti nézettel is.

A beállítóvarázsló a Gmailt, a Yahoot, az iCloudot, az Outlookot és egyedi IMAP-szervereket támogat. Sneddon egy Vivaldi webmail-fiókkal próbálta ki. A levelek kézzel vagy beállított időközönként frissíthetők, az asztali értesítésekből pedig közvetlenül olvasottnak jelölhető vagy törölhető egy üzenet.

## Funkciók

A program címkéket, keresést, halasztást, piszkozatokat, csak olvasatlanokat mutató szűrőt és helyi címkemódot kínál. A levelekben lévő képeket az `I` billentyűre mutatja meg, olyan terminálokban, amelyek grafikát tudnak megjeleníteni. Sneddon a Ghosttyt használta. A megbízható feladók jóváhagyhatók, így tőlük a képek automatikusan betöltődnek.

A `c` billentyűvel nyíló szerkesztő mellékleteket, piszkozatokat és időzített küldést támogat, egy elküldött levél pedig néhány másodpercen belül `ctrl` + `z`-vel visszahívható. Helyesírás-ellenőrzés is van, de be kell kapcsolni. A beállítások a felületen belül érhetők el, egy buktatóval: Sneddon szerint a változtatások után `alt` + `s`-t kell nyomni, mert ha csak `esc`-kel lép ki a felhasználó, a módosítások elvesznek.

A TideMail opcionális, alapból kikapcsolt AI-funkciókat is kínál összefoglalókhoz, levélrendezéshez és nyelvtani ellenőrzéshez. Ezek OpenAI-típusú API-kulcsokkal vagy helyi Ollama-szerverrel működnek. Sneddon nem próbálta ki őket. Parancssori kapcsolókkal szkriptelni is lehet.

## Telepítés

Ubuntun a TideMail a [GitHub-tárolójából](https://github.com/allisonhere/tidemail) származó szkripttel telepíthető. A `~/.local/bin` mappába kerül, és parancsikont tesz az alkalmazásrácsba. Ez az Ubuntu alapértelmezett terminálját, a Ptyxist nyitja meg, amely nem tud képeket megjeleníteni, ezért aki képeket is látni szeretne, indítsa a TideMailt egy azt támogató terminálból. A program magától keresi a frissítéseket, ez kikapcsolható. Sneddon gépén induláskor körülbelül 80 MB, háttérben futva körülbelül 200 MB memóriát használt.

## Hol a helye

A terminálos levelezőknek, például a muttnak, a NeoMuttnak és az aercnek hűséges felhasználóik vannak. A cikk nem hasonlítja össze őket közvetlenül a TideMaillel. Az értesítések, az időzített küldés és a grafikus részletek azoknak szólnak, akik egy terminálos program sebességét szeretnék, az asztali levelezőkből ismert funkciókkal.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/tidemail-terminal-email-client), 2026. december 4.
