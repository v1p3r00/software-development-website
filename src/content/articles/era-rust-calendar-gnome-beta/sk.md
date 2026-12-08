---
title: "Era, kalendár pre GNOME v Ruste, je v bete"
description: "Aplikácia sa dá nainštalovať z Flathubu."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, desktop]
date: 2026-09-26 06:15
---

Era, nová aplikácia kalendára pre prostredie GNOME napísaná v jazyku Rust, sa dostala do bety a je dostupná na Flathube. Projekt ju opisuje ako peknú a výkonnú, používa rozhranie GTK4 a libadwaita a prispôsobuje sa rôznym veľkostiam okna. OMG! Ubuntu o bete informoval 26. septembra 2026.

## Čo Era dokáže

Era pokrýva hlavné úlohy kalendára na počítači. Používatelia môžu prechádzať dátumy, pridávať, upravovať a vyhľadávať udalosti a synchronizovať ich s online službami. Ponúka ročné, mesačné a agendové zobrazenie a bočný panel na správu viacerých kalendárov. Editor udalostí rieši názov, čas a trvanie udalosti, či sa opakuje alebo je jednorazová, a miesto alebo odkaz na videokonferenciu.

Podľa OMG! Ubuntu je rozhranie veľmi čisté a dobre sa prispôsobuje. Keďže používa libadwaita, Era sa riadi zásadami dizajnu GNOME a rozloženie prispôsobuje aj úzkym oknám, takže sa dá používať aj na linuxových telefónoch s prostredím založeným na GNOME.

## Ako ukladá udalosti

Era nekomunikuje so službami kalendára priamo. Používa Evolution Data Server (EDS), rovnaký backend ako GNOME Kalendár a ďalšie aplikácie GNOME, a to cez medzivrstvu s názvom Clepsydre. Táto vrstva má umožniť neskôr zapojiť aj iné backendy. Udalosti sa dajú ukladať lokálne, importovať zo súborov .ics alebo synchronizovať so službami, ktoré EDS podporuje.

## Kto za ňou stojí

Projekt je na GitLabe GNOME pod účtom TitouanReal. Betu možno nainštalovať z Flathubu s identifikátorom org.gnome.gitlab.TitouanReal.Era.

## Prečo je to dôležité

GNOME už má vlastnú aplikáciu Kalendár a pre Linux existuje viacero ďalších kalendárových klientov. Era patrí do vlny nových aplikácií GNOME napísaných v Ruste, ktorý sa v komunite GNOME stal obľúbeným vďaka bezpečnosti pamäte a dobrým väzbám na GTK. Ako beta môže ešte obsahovať chyby, no používateľom GNOME dáva ďalšiu možnosť čistého a rýchleho kalendára, ktorý zapadá do súčasného dizajnu prostredia.

Písali o tom aj: [Flathub](https://flathub.org/en/apps/org.gnome.gitlab.TitouanReal.Era)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/era-rust-calendar-gnome-beta), 26. septembra 2026
