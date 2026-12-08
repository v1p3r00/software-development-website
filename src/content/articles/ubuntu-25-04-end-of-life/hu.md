---
title: "Január 15-én véget ér az Ubuntu 25.04 támogatása"
description: "A biztonsági frissítésekhez 25.10-re kell váltani."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-01-08 04:45
---

Az Ubuntu 25.04 „Plucky Puffin“ támogatása 2026. január 15-én véget ér. Az OMG! Ubuntu 2026. január 8-án emlékeztette a felhasználókat, hogy ezután a kiadás nem kap több biztonsági javítást, alkalmazásfrissítést és hibajavítást.

## Mit jelent a támogatás vége

Az Ubuntu 25.04 köztes kiadás. 2025 áprilisában jelent meg, és mint minden nem LTS változat, kilenc hónapig kapott frissítéseket. A támogatás vége után a rendszer továbbra is elindul és működik, de az újonnan talált biztonsági hibák javítatlanok maradnak.

A külső szoftvereket is érinti. A gyártók, a PPA-k és más APT-tárolók általában leállnak az adott kiadás csomagjaival, amikor annak lejár a támogatása. A Canonical végül archív szerverre költözteti a kiadás tárolóját, ami megnehezíti a csomagok apt-tal történő telepítését.

## A frissítés útja

A felhasználóknak az Ubuntu 25.10 „Questing Quokka“ változatra érdemes frissíteniük. Ez a Szoftverfrissítő Frissítés gombjával vagy terminálban a `sudo do-release-upgrade` paranccsal tehető meg. A helyben végzett frissítés általában 30-60 percig tart, az OMG! Ubuntu előtte biztonsági mentést javasol.

Két dologra kell figyelni:

- A külső PPA-kat és tárolókat a frissítés kikapcsolja, utána a Szoftverek és frissítések alkalmazásban újra be kell kapcsolni őket.
- Az Ubuntu 25.10-ben lévő GNOME 49 csak Waylanden fut. Akik X11 (Xorg) munkamenetre támaszkodnak, fontolják meg egy másik asztali környezet használatát vagy az Ubuntu 24.04 LTS újratelepítését.

## Rövid megálló

Magának az Ubuntu 25.10-nek is csak nagyjából hat hónap támogatása maradt, körülbelül 2026 júliusáig. A következő hosszú távú kiadás, az Ubuntu 26.04 LTS „Resolute Raccoon“ 2026 áprilisában várható.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/ubuntu-25-04-end-of-life), 2026. január 8.
