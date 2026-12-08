---
title: "Gelly je desktopový prehrávač hudby pre Jellyfin a Navidrome"
description: "Je napísaný v Ruste s GTK4 a libadwaita a funguje aj so servermi kompatibilnými so Subsonic."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, zvuk]
date: 2026-10-30 01:45
---

Gelly je nový desktopový hudobný prehrávač pre Linux, ktorý sa pripája k vlastným hudobným serverom Jellyfin a Navidrome. Projekt sa opisuje ako natívny a ľahký hudobný prehrávač pre tieto a kompatibilné servery. Aplikáciu predstavil web OMG! Ubuntu 29. októbra 2026 v článku s podpisom Joey Sneddon.

## Na čo slúži

Jellyfin je bezplatný open-source mediálny server, ktorý mnohí prevádzkujú doma na streamovanie vlastných filmov, seriálov a hudby. Navidrome je server len na hudbu, ktorý používa Subsonic API. Oba majú webové rozhranie, ale natívna desktopová aplikácia je často rýchlejšia a lepšie zapadá do zvyšku desktopu.

Gelly je len klient. Podľa OMG! Ubuntu nerobí nič, kým ju nenasmerujete na server Jellyfin alebo Navidrome. Pri prvom spustení sa sprievodca nastavením opýta na adresu servera a prihlasovacie údaje.

## Funkcie

Po pripojení umožňuje Gelly prehliadať, prehrávať a ovládať hudbu uloženú na serveri. Ponúka zobrazenie albumov, interpretov, playlistov a skladieb, predvolene mriežku obalov albumov a vo väčšine zobrazení aj triedenie. Ďalšie funkcie:

- akcia „prehrať podobné“ pre skladbu, album alebo interpreta
- synchronizované texty piesní posúvané po riadkoch, ak sú k dispozícii
- vyrovnávanie hlasitosti ReplayGain a prehrávanie bez medzier
- obľúbené skladby
- podpora MPRIS, takže s ňou fungujú ovládače médií na desktope aj multimediálne klávesy
- možnosť spustiť nové prehľadanie knižnice na serveri
- nastavenia na vypnutie ďalších vizuálnych efektov, ako sú rozmazané pozadia, kompaktný režim, zabránenie uspaniu počas prehrávania a nastavenie transkódovania

Sťahovanie textov závisí od doplnku Jellyfin pre texty piesní. Gelly neupravuje metadáta, nezobrazuje ovládací panel Jellyfin ani nespravuje doplnky, pretože tieto úlohy rieši samotný server.

## Ako je postavená

Gelly je napísaná v jazyku Rust a používa GTK4 a libadwaita, rovnakú sadu nástrojov a dizajnovú knižnicu ako moderné aplikácie GNOME. Vďaka tomu vyzerá ako natívna aplikácia GNOME a podporuje svetlý aj tmavý štýl desktopu. Kód je na GitHube pod účtom Fingel.

## Inštalácia

Gelly je dostupná na Flathube pod identifikátorom io.m51.Gelly, kde sa podľa OMG! Ubuntu objavila aj na titulnej stránke. Používatelia Arch Linuxu ju môžu nainštalovať aj z AUR.

## Prečo je to zaujímavé

Čoraz viac ľudí presúva svoje hudobné zbierky na vlastné servery, aby sa vyhli predplatnému streamovacích služieb alebo si ponechali súbory, ktoré vlastnia. Dobré desktopové klienty boli v Linuxe jedným z chýbajúcich dielikov. Gelly sa nesnaží nahradiť webové rozhranie servera, ale na každodenné počúvanie ponúka rýchly a sústredený prehrávač, ktorý sa na desktope GNOME cíti ako doma.

Písali o tom aj [Gelly na Flathube](https://flathub.org/en-GB/apps/io.m51.Gelly).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/gelly-jellyfin-desktop-music-player-linux), 30. októbra 2026
