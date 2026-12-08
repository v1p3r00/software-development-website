---
title: "Prehliadač Ladybird je po štyroch rokoch v alfe"
description: "Testovacie verzie sú pre Linux a macOS. Niektoré weby ešte nefungujú a tím nesľubuje bezpečnosť."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, web]
date: 2026-11-24 02:15
---

Ladybird, nezávislý webový prehliadač s vlastným jadrom namiesto Chromia, WebKitu alebo Gecka, dosiahol po štyroch rokoch vývoja prvé alfa vydanie. O vydaní informoval web OMG! Ubuntu 23. novembra 2026 v článku s podpisom Joey Sneddon.

## Čo je táto alfa

Tím Ladybird ju označuje za skromné, ale funkčné testovacie vydanie. Niektoré stránky nebudú fungovať, iné môžu padať a tím podľa vlastných slov nič nesľubuje v oblasti bezpečnosti. Prehliadač je dostupný pre Linux (x86-64 a Arm64) a pre macOS len na Apple Silicon. Na Linuxe sa dá nainštalovať cez Flatpak a v Ubuntu 24.04 a 26.04 cez repozitár apt.

## Prehliadač od základu

Takmer každý dnešný prehliadač stojí na jednom z troch jadier: Blink od Google, WebKit od Apple alebo Gecko od Mozilly. Ladybird je iný. Podľa stránky projektu na GitHube sú HTML, CSS, DOM, rozloženie, JavaScript aj WebAssembly implementované od nuly. Projekt vyrástol z hobby operačného systému SerenityOS a vedie ho jeho zakladateľ Andreas Kling. Kvôli bezpečnosti pamäte tím prechádza na jazyk Rust a kód v C++ prepisuje pomocou nástrojov AI, ktoré podľa tímu riadi človek.

## Čo funguje

Alfa má karty (hore alebo voliteľne zvislo), nastavenia vzhľadu vrátane vynúteného tmavého režimu, záložky, históriu, vyhľadávanie v kartách, nastavenia pre jednotlivé stránky, notifikácie a panel sťahovania. Obsahuje vstavaný blokovač obsahu. Rozšírenia ani import údajov z iných prehliadačov zatiaľ nie sú. Predvolený vyhľadávač nie je nastavený, na výber sú Google, DuckDuckGo, Ecosia a Kagi. Pre vývojárov sú podporované WebDriver a protokol Firefox DevTools.

Pri testovaní pre článok nefungovali dobre Spotify a Netflix a YouTube v 480p sa sekal.

## Financovanie a kontroverzia

Ladybird sa financuje z darov a sponzorstva, nie z dohôd s vyhľadávačmi ani z údajov používateľov. Medzi podporovateľmi sú Proton, Cloudflare, Shopify, Mitchell Hashimoto a 37signals. Článok pripomína aj kritiku Klinga za staršie vyjadrenia k rodovo neutrálnemu jazyku a za zdieľanie príspevkov Davida Heinemeiera Hanssona, spoluzakladateľa 37signals.

## Prečo na tom záleží

Štvrté nezávislé jadro by prinieslo webu viac rozmanitosti v čase, keď dominuje Blink. Ladybird má od každodenného používania ďaleko a termín bety či stabilnej verzie nie je, no alfa je dôveryhodný začiatok.

Písali o tom aj [Ladybird](https://ladybird.org/posts/alpha/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ladybird-browser-enters-alpha), 24. novembra 2026
