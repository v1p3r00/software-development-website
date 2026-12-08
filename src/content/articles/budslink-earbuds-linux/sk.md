---
title: "BudsLink ovláda AirPods a Galaxy Buds na Linuxe"
description: "Aplikácia v GTK4 ukazuje batériu a prepína potlačenie hluku na slúchadlách Apple, Sony, Samsung a Nothing."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, zvuk]
date: 2026-06-22 22:45
---

Nová aplikácia s otvoreným kódom umožňuje používateľom Linuxu ovládať bezdrôtové slúchadlá Bluetooth od Apple, Sony, Samsungu a Nothing bez mobilných aplikácií výrobcov. OMG! Ubuntu 22. júna 2026 informoval o aplikácii BudsLink, ktorá priamo z desktopu ukazuje stav batérie a prepína funkcie ako potlačenie hluku.

## Čo dokáže

Väčšina bezdrôtových slúchadiel potrebuje na čokoľvek nad rámec základného prehrávania sprievodnú aplikáciu pre Android alebo iOS. Na počítači s Linuxom sa pripoja ako obyčajné zvukové zariadenie Bluetooth a ich nastavenia zostávajú nedostupné. BudsLink túto medzeru vypĺňa. Podľa zariadenia dokáže zobraziť a ovládať:

- Stav batérie každého slúchadla aj nabíjacieho puzdra, ak ho slúchadlá hlásia
- Aktívne potlačenie hluku a zvuky okolia
- Upscaling DSEE od Sony
- Conversation Awareness s voliteľným automatickým stíšením, keď používateľ začne hovoriť
- Pozastavenie a pokračovanie pomocou detekcie vloženia do ucha alebo gest
- Nastavenie tlačidiel a predvoľby ekvalizéra

Funkcie sa líšia podľa modelu, pretože každá značka sprístupňuje iné nastavenia.

## Podporované slúchadlá

BudsLink podporuje väčšinu modelov Apple AirPods a Beats, mnohé zvukové zariadenia Sony, Samsung Galaxy Buds a slúchadlá značiek Nothing a CMF. Podpora Sony WH-XB900N pribudla nedávno a Google Pixel Buds sú plánované v ďalšom vydaní. Aplikáciu nepodporuje ani neschválil žiadny z výrobcov.

## Ako funguje

BudsLink je aplikácia postavená na GTK4 a libadwaita, zverejnená pod prezývkou maniacx. So slúchadlami komunikuje priamo cez sokety L2CAP a RFCOMM, ktoré poskytuje BlueZ, Bluetooth zásobník Ubuntu a väčšiny ďalších distribúcií. Nepotrebuje teda žiadne ďalšie ovládače.

Môže bežať aj ako služba D-Bus na pozadí. Samostatný projekt BudsLink Companion pridáva rozšírenie pre GNOME Shell, applet a widget pre KDE Plasma a applet pre Cinnamon, takže stav batérie a ovládanie môžu byť priamo na paneli. Companion je zatiaľ v beta verzii a inštaluje sa z GitHubu skriptom.

## Ako ho získať

BudsLink je na Flathube ako `io.github.maniacx.BudsLink`. Na Ubuntu 26.04 LTS sa dá nainštalovať aj cez obchod s aplikáciami Bazaar. OMG! Ubuntu ho označuje za všestrannejší než LibrePods, starší projekt pre AirPods na Linuxe, pretože pokrýva viac hardvéru a ponúka viac možností integrácie do desktopu.

Web projektu: [maniacx.github.io/BudsLink](https://maniacx.github.io/BudsLink).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/budslink-airpods-galaxy-buds-linux), 22. júna 2026
