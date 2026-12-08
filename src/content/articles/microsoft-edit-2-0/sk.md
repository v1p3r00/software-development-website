---
title: "Open-source terminálový editor Edit 2.0 od Microsoftu má zvýrazňovanie syntaxe"
description: "Vydanie zlepšuje aj hľadanie a nahrádzanie cez regulárne výrazy a pridáva nové skratky."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open source, vývoj]
date: 2026-09-18 02:15
---

Microsoft vydal verziu 2.0 programu Edit, svojho malého open-source textového editora pre príkazový riadok. Najväčšou novinkou je zvýrazňovanie syntaxe pre približne 20 jazykov. Vydanie zlepšuje aj vyhľadávanie a nahrádzanie a pridáva nové klávesové skratky. Server OMG! Ubuntu zverejnil správu 17. septembra 2026 a na druhý deň ju aktualizoval.

## Čo je Edit

Edit je malý multiplatformový textový editor pre terminál. Používa klávesové skratky v štýle VS Code, podporuje myš, zvláda konce riadkov LF aj CRLF a dokáže otvoriť viac súborov naraz. Microsoft ho v roku 2025 uvoľnil ako open source, ako moderného nástupcu starého editora z MS-DOS. Je napísaný v jazyku Rust.

## Zvýrazňovanie syntaxe

Edit 2.0 zvýrazňuje kód v jazykoch C, C++, C#, F#, Go, Java, JavaScript, JSON, Lua, Markdown, Odin, PowerShell, Python, Ruby, Rust, shell skript, TOML, XML a YAML. Podľa poznámok k vydaniu funkcia zväčší program len asi o 40 KB a spracuje viac ako 100 MB textu za sekundu, takže nespomalí nástroj, ktorý sa má spustiť okamžite.

## Úpravy a vyhľadávanie

Vyhľadávanie a nahrádzanie teraz dokáže v náhrade použiť nájdený text. Nové skratky presúvajú riadky pomocou Alt+Hore a Alt+Dole, Tab a Shift+Tab odsadzujú alebo vracajú odsadenie výberu a Ctrl+L označí aktuálny riadok.

Menšie zmeny zahŕňajú viditeľné medzery vo výbere, bodku v názve okna terminálu pri neuložených zmenách, výber súboru pri otvorení priečinka, prirodzené radenie v tomto výbere a automatické vytvorenie chýbajúcich nadradených priečinkov pri ukladaní. Pribudla aj prvá podpora súboru settings.json, zatiaľ len pre priradenie typov súborov (`files.associations`).

## Kompilácia a inštalácia

Na kompiláciu Edit teraz stačí Rust 1.93 alebo novší, predtým bol potrebný nočný kompilátor. Repozitár na GitHube dostal aj súbor snapcraft.yaml.

Na Ubuntu je Edit dostupný ako neoficiálny snap, ktorý udržiava Aaron Prisk z Canonicalu. Inštaluje sa príkazom `sudo snap install msedit --classic` a spúšťa príkazom `msedit`. Kompletné poznámky k vydaniu sú na [GitHube](https://github.com/microsoft/edit/releases/tag/v2.0.0).

## Prečo je to dôležité

Edit ponúka používateľom Windows, macOS aj Linuxu rovnaký jednoduchý terminálový editor so skratkami, ktoré poznajú z VS Code. Pre tých, ktorým sú Vim či Emacs príliš zložité a nano príliš obmedzené, bolo zvýrazňovanie syntaxe hlavným chýbajúcim prvkom. S verziou 2.0 je Edit praktickejšou voľbou na rýchle úpravy konfiguračných súborov a skriptov.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/microsoft-edit-2-0-update), 18. septembra 2026
