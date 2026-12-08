---
title: "GNOME 50 ruší prístup ku Google Drive v Súboroch"
description: "Prepínač, ktorý pripájal Google Drive do Nautilusu, zmizol, pošta, kalendár a kontakty sa synchronizujú ďalej."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, GNOME]
date: 2026-03-31 02:15
---

GNOME 50 už neumožňuje pripojiť Google Drive v aplikácii Súbory. Zmizla možnosť prehliadať Drive z bočného panela Nautilusu cez Online účty GNOME a dôvodom je knižnica, ktorú nikto neudržiava. Web OMG! Ubuntu o zmene informoval 30. marca 2026. Dotkne sa každého, kto prejde na Ubuntu 26.04 LTS, ktoré obsahuje GNOME 50.

## Čo sa zmenilo

Používatelia sa stále môžu v Online účtoch GNOME prihlásiť ku Google účtu kvôli pošte, kontaktom a kalendáru. Prepínač „Súbory“, ktorý pridával Google Drive do Nautilusu, však zmizol. V betaverzii Ubuntu 26.04 sa prepínač ešte môže zobrazovať, ale nefunguje: otvorenie Drive v Nautiluse ukáže chybu prístupu. Aktualizované balíky, ktoré prepínač skryjú, už prichádzajú do vývojových zostáv Ubuntu.

Staršie verzie GNOME vrátane tej v Ubuntu 24.04 LTS Drive stále podporujú. Používatelia, ktorí prejdú z 24.04 na 26.04, o túto integráciu prídu.

## Príčina: libgdata

Podpora Drive v GNOME stála na knižnici libgdata, ktorá prepája aplikácie GNOME s API Google. Takmer štyri roky nemá aktívnu správu. V decembri 2022 z vývojárskeho tímu GNOME zaznela od Michael Catanzaro výzva na dobrovoľníkov s upozornením, že ak sa nikto nenájde, integrácie prestanú fungovať. Nikto sa nenašiel.

V roku 2025 GVFS, vrstva, ktorá Nautilusu sprístupňuje vzdialené úložiská, odstránila závislosť od libgdata. Vývojári GVFS napísali, že libgdata sa neudržiava a je jedinou vecou, ktorá v GNOME drží libsoup2. Stará HTTP knižnica libsoup2 sa tiež neudržiava a podľa bezpečnostného prehľadu Debianu má známe zraniteľnosti. Odstránenie bolo bezpečnostným rozhodnutím.

## Ľahká cesta späť neexistuje

Na fóre GNOME Discourse z vývojárskeho tímu GNOME (Emmanuele Bassi) zaznelo potvrdenie, že funkcia už nie je podporovaná, s odporúčaním, aby sa záujemcovia o jej návrat obrátili na správcov GVFS. Podľa ďalšieho vyjadrenia od Michael Catanzaro uplynulo toľko času, že libgdata je už archivovaná, takže do nej nemožno prispievať, ani keby niekto chcel. Návrat funkcie by si pravdepodobne vyžadoval fork libgdata. Oficiálna náhrada sa neplánuje a Google neponúka natívneho klienta Drive pre Linux.

## Čo použiť namiesto toho

Najjednoduchšou alternatívou je zatiaľ rclone. Nástroj pre príkazový riadok je dostupný v repozitároch Ubuntu, dokáže pripojiť Google Drive ako lokálny priečinok a vyžaduje jednorazové nastavenie mimo Online účtov GNOME. Pre tých, ktorí nechcú používať terminál, existujú k rclone aj grafické rozhrania.

## Prečo na tom záleží

Google Drive v správcovi súborov bol jednou z výhod, vďaka ktorým GNOME pôsobil prepojene s bežnými cloudovými službami. Jeho odstránenie ukazuje cenu spoliehania sa na knižnice udržiavané dobrovoľníkmi: keď sa o komponent nikto nestará, časom sa stane bezpečnostným rizikom a musí odísť.
Písali o tom aj: [GNOME Discourse](https://discourse.gnome.org/t/google-drive-in-gnome-50/34417/2)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/google-drive-not-working-nautilus-ubuntu-26-04), 31. marca 2026
