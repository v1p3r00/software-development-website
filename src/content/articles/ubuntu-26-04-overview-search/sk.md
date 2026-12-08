---
title: "Ubuntu 26.04 pridáva do prehľadu vyhľadávanie Snapov a webu"
description: "Dve rozšírenia GNOME Shell sú predvolene zapnuté."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie, GNOME]
date: 2026-03-06 19:45
---

Ubuntu 26.04 LTS pridáva do Prehľadu GNOME dve nové funkcie vyhľadávania: vyhľadávanie na webe a hľadanie aplikácií v Snap Store priamo z pracovnej plochy. OMG! Ubuntu o zmene informoval 6. marca 2026. Obe prichádzajú ako rozšírenia GNOME Shell, ktoré sú v denných zostaveniach 26.04 predvolene nainštalované a zapnuté.

## Web Search Provider

Prvé rozšírenie, Web Search Provider, umožňuje spustiť vyhľadávanie Google z Prehľadu. Po kliknutí na výsledok sa v predvolenom prehliadači, ak sa nezmenil, vo Firefoxe, otvorí nová karta s vyhľadávaním zadaného textu v Google. Odkaz obsahuje referenčné parametre Ubuntu, teda kódy, z ktorých Google vie, že vyhľadávanie prišlo z Ubuntu.

Pre GNOME ako celok funkcia nie je nová. GNOME Web, vlastný prehliadač projektu GNOME, už ponúka podobného poskytovateľa vyhľadávania.

## Snap Search Provider

Druhé rozšírenie, Snap Search Provider, porovnáva zadaný text s aplikáciami v Snap Store, ktoré ešte nie sú nainštalované. Výsledky sa zobrazia ako zoznam s ikonami a krátkymi popismi a kliknutie otvorí App Center na stránke danej aplikácie. Rozšírenie funguje cez snapd, službu na pozadí, ktorá spravuje snapy.

Ani návrhy aplikácií v Prehľade nie sú nové. GNOME Software a jeho skoršia odnož v Ubuntu, Software Center, ich tam už zobrazovali.

## Prvé nedostatky

OMG! Ubuntu našiel v denných zostaveniach niekoľko nedostatkov. Zhoda bola voľná: hľadanie „VLC" vrátilo mnoho voľne súvisiacich výsledkov, ale nie samotné VLC. Zdrojový kód obsahuje webovú záložnú možnosť zakomentovanú s poznámkou „zatiaľ to nerobme". Rozšírenie pre Snap tiež nehľadá, keď je počítač na meranom pripojení. Podľa webu ani jedno rozšírenie nemožno považovať za hotové.

## Súkromie

Zmeny pripomínajú funkciu Shopping Lens zo starého prostredia Unity, ktorá v roku 2012 posielala lokálne vyhľadávania používateľov na server Canonicalu a vyvolala ostrú kritiku. Podľa OMG! Ubuntu je nový prístup iný. Vyhľadávanie v Snap ide cez lokálnu službu snapd, nie priamo na vzdialený server, a webové vyhľadávanie kontaktuje web až po kliknutí na výsledok.

## Ako ich vypnúť

Kto funkcie nechce, môže obe rozšírenia vypnúť v zozname rozšírení. Podľa OMG! Ubuntu sa obe dajú vypnúť, ak ich niekto nechce používať.

## Prečo je to dôležité

Ubuntu rozšírenia predstavuje ako pohodlie. Vyhľadávanie v Snap ušetrí cestu do App Center a webové vyhľadávanie dáva rýchlu skratku ku Google. Keďže 26.04 je vydanie LTS, ktoré mnohí budú používať roky, na tom, ako funkcie fungujú a ako narábajú so súkromím, záleží viac než pri krátkodobom vydaní.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-2604-gnome-search-extensions), 6. marca 2026
