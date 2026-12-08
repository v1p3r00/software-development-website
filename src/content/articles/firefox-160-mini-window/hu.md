---
title: "Lebegő miniablakot hoz a Firefox 160"
description: "A béta funkció egy lapot vagy oldalrészletet mindig felül tartott ablakban mutat."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-11-10 02:15
---

A Mozilla kiadta a Firefox 160-at, amely tesztváltozatban hozza a Mini Window-t, egy lebegő módot, amely egy teljes lapot vagy egy oldalnak csak egy részét mindig a többi ablak fölött tartja. A kiadásról Joey Sneddon írt az OMG! Ubuntun 2026. november 9-én.

## Mini Window

A Mini Window béta jelölésű, a Mozilla visszajelzéseket kér. Teljes lapnál jobb gombbal kell a lapra kattintani, a Move Tab menüben a Move to Mini Window lehetőséget választani. A lapból kicsi, átméretezhető, mindig felül lévő ablak lesz, automatikusan rejtőző címsorral és navigációs gombokkal. Eszköztárgomb is hozzáadható. A szokatlanabb lehetőség egy oldal egyetlen részének kiemelése: jobb klikk, Move Section to Mini Window, majd egy keretet kell rajzolni a terület köré. A Mozilla szerint a funkció hasznos, ha valaki több dolgot csinál egyszerre, és néhány információforrást folyamatosan szem előtt kell tartania, például egy élő eredményt, egy csevegést vagy egy referenciaoldalt egy másik alkalmazásban végzett munka közben.

## További változások

A kép a képben videóablakok 0,25-szörös és 2-szeres közötti lejátszási sebesség gombot kapnak, ha az ablak elég nagy. A címsor sima szövegnél "Paste and Search", webcímnél továbbra is "Paste and Go" lehetőséget kínál. Az előzmények bejegyzései az oldalsávból a lapsávra húzva megnyithatók. A Firefox támogatja a Matroska (MKV) videót FLAC, MP3 vagy PCM hanggal, és a SpeechRecognition Web Speech API-n keresztül a valós idejű beszédfelismerést. Az oldalak letilthatók abban, hogy a mailto és hasonló linkek kezelését kérjék. macOS-en a WebGL már az Apple Metal API-ján fut.

A javítások jobb kontrasztot adnak a domainnév és a cím többi része között, javítják az érintőképernyős szövegkijelölést és kurzorelhelyezést, valamint a lefagyásokat NTLM-et vagy Kerberost használó céges intranetes oldalakon való bejelentkezéskor. Szokás szerint a kiadás biztonsági javítások sorát is tartalmazza, ezeket az mfsa2026-125-ös közlemény sorolja fel.

## Linuxon

A Firefox saját bináris kiadásai automatikusan frissülnek. Az Ubuntu-felhasználók a háttérben kapják meg a frissítést a Snap Store-ból, más disztribúciók a szokásos csomagtárolóikon keresztül szállítják.

## Miért fontos

A lebegő ablakok a böngészőkben eddig főleg videóra korlátozódtak. Ha egy oldal bármely része felül maradhat, az kicsi, de praktikus újítás a több alkalmazással dolgozóknak.

Erről írt még a [Mozilla biztonsági közleménye](https://www.mozilla.org/en-GB/security/advisories/mfsa2026-125/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/firefox-160-released-mini-window), 2026. november 10.
