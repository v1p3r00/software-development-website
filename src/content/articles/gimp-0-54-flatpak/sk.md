---
title: "GIMP 0.54 z roku 1996 beží ako Flatpak"
description: "Vývojár balooii zabalil verziu spred GTK pre 64-bitové linuxové plochy s Waylandom."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, história techniky]
date: 2026-06-29 01:15
---

Verziu programu GIMP z roku 1996 je teraz možné nainštalovať na moderný linuxový desktop. OMG! Ubuntu 29. júna 2026 informoval, že GIMP 0.54, skorú predbežnú verziu slobodného editora obrázkov, zabalil do formátu Flatpak vývojár s prezývkou balooii. Balík funguje na 64-bitových linuxových systémoch s Waylandom.

## Kúsok histórie otvoreného softvéru

GIMP 0.54 vyšiel v roku 1996, dva roky pred verziou 1.0 z roku 1998. Jeho rozhranie stálo na knižnici Motif, ktorá vtedy nebola otvorená. Podľa stránky o histórii projektu GIMP znemožňoval Motif efektívnu distribúciu programu veľkému počtu používateľov.

Z tohto problému vznikol jeden z najvplyvnejších kusov linuxového softvéru. Peter Mattis, študent UC Berkeley a jeden zo zakladateľov GIMP, nahradil Motif novou knižnicou napísanou priamo pre program: GTK, teda GIMP Toolkit. V roku 1997 sa GTK stal základom desktopového prostredia GNOME a dodnes patrí k dvom hlavným knižniciam pre linuxové aplikácie.

Verzia 0.54 má miesto aj v linuxovej kultúre. Podľa OMG! Ubuntu práve v tejto verzii GIMP nakreslil Larry Ewing myšou pôvodného tučniaka Tuxa, maskota Linuxu.

## Čo funguje a čo nie

Flatpak je podľa všetkého najstaršia verzia GIMP, ktorej zdrojový kód sa dá stále skompilovať. Už mala systém zásuvných modulov, hoci OMG! Ubuntu poznamenáva, že rozhranie Motif odradilo mnohých prvých prispievateľov.

Použiteľný editor podľa dnešných meradiel čakať nemožno. Ide o betaverziu s chybami. Chýbajú vrstvy, efekty sú schované pod pravým kliknutím na plátno a textový nástroj môže potrebovať staré písma X11. Chýba aj Wilber, maskot GIMP, ktorý prišiel neskôr. OMG! Ubuntu ho označuje za nástroj na nostalgiu alebo retro grafiku, nie na vážnu prácu. Podľa popisu balíka je určený pre tých pár ľudí, ktorých to zaujíma.

## Inštalácia

Ide o komunitný projekt, nie oficiálne vydanie GIMP. Súbor Flatpak je na stránke balooii na serveri GNOME GitLab. Na Ubuntu stačí podľa potreby nainštalovať Flatpak a spustiť príkaz `flatpak install --user gimp-0.54.1-10.flatpak`. Ak textový nástroj nefunguje, pomôže inštalácia balíka `xfonts-base`.

Ďalšie dobové zásuvné moduly a návody sú v pláne neskôr. Projekt má aj vlastnú webovú stránku na službe GitLab Pages od GNOME.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/gimp-1996-flatpak), 29. júna 2026
