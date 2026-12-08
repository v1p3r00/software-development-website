---
title: "Ukážka spúšťača Epic pre Linux prešla na GE-Proton 11-14"
description: "Epic priebežne opravuje chyby v ukážke Games Launcher pre Linux."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, hry]
date: 2026-12-05 11:45
---

Epic Games aktualizoval linuxovú ukážkovú verziu nového Epic Games Launchera, ktorá teraz používa GE-Proton 11-14, oveľa novšiu verziu komunitného nástroja na spúšťanie hier pre Windows na Linuxe. GamingOnLinux o zmene informoval 5. decembra 2026 v článku s podpisom Liam Squires-Hand (majiteľ webu).

## Z GE-Proton 10 na 11

Doteraz spúšťač spúšťal hry cez GE-Proton 10-34 z marca 2026. Verzia spúšťača 0.129.0 zo 4. decembra to mení. Poznámky k vydaniu uvádzajú, že na Linuxe je už podporovaný GE-Proton 11 a spúšťač bude používať verziu GE-Proton11-14. Samotný GE-Proton 11-14 vyšiel o niekoľko týždňov skôr.

Squires-Hand napísal, že zmena by mala priniesť, dúfajme, oveľa lepšiu kompatibilitu s hrami z Epic Games Store. Používatelia nemusia nič robiť: spúšťač aktualizuje nástroj na pozadí a ukladá ho do `~/.local/share/com.epicgames.eglv2/compat/runtime`. Inú verziu Protonu si v aplikácii vybrať nemožno.

GE-Proton spravuje vývojár známy ako GloriousEggroll. Stavia na Protone od Valve a pridáva opravy a mediálne kodeky, ktoré oficiálna verzia neobsahuje.

## Týždeň plný aktualizácií

Linuxová ukážka sa objavila v októbri 2026, keď Epic oznámil aj natívnu podporu spúšťača pre Linux a prácu na Fortnite pre Linux s vylepšeným Easy Anti-Cheat. Odvtedy Epic vydáva aktualizácie rýchlo. Za jediný týždeň vyšli verzie 0.125.0 až 0.129.0.

Verzia 0.128.0 opravila dve linuxové chyby: kliknutie na upozornenie neobnovilo minimalizovaný spúšťač a menu v lište niekedy nepresunulo okno dopredu. Verzia 0.127.0 pozastaví sťahovanie, keď je disk plný, a ak pri spustení zlyhá prihlásenie, ponúkne možnosť Play offline. Staršie zostavy opravili hry, ktoré sa niekedy spustili dvakrát, a umožnili presunúť sociálny panel do samostatného okna.

## Reakcia komunity

Čitatelia GamingOnLinux o kroku diskutovali. Niektorí sa pýtali, prečo môže Epic dodávať GE-Proton, kým Valve drží vlastný Proton oddelene. Podľa jedného z komentárov spúšťač sťahuje GE-Proton z GitHubu po súhlase používateľa a Epic ho sám nedistribuuje.

Pre hráčov na Linuxe je oficiálny spúšťač, ktorý si kompatibilitu rieši sám, veľkou zmenou oproti minulým rokom, keď hry z Epicu potrebovali nástroje tretích strán ako Heroic alebo Lutris. Novší základ Protonu by mal pomôcť, aby viac hier fungovalo hneď, tituly s ochranou proti podvádzaniu však stále závisia od toho, čo povolí ich vývojár.

Úplný zoznam zmien je v [poznámkach k vydaniu](https://launcher.epicgames.com/release-notes) od Epicu.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/epic-games-launcher-preview-for-linux-adds-in-ge-proton-11-14/), 5. decembra 2026
