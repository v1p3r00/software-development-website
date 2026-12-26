---
title: "AMD chce presunúť HIPIFY, nástroj na prevod kódu CUDA, do projektu LLVM"
description: "HIPIFY prevádza kód napísaný pre grafické karty Nvidia tak, aby bežal na hardvéri AMD. Vývojári LLVM majú teraz povedať, či ho chcú prijať."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, programming, amd]
date: 2026-12-26 07:06
image: /articles/amd-hipify-llvm-upstream/share-sk.jpg
---

AMD sa pýta komunity LLVM, či sa má jeho nástroj HIPIFY stať súčasťou projektu LLVM. HIPIFY prekladá programy napísané pre platformu Nvidia CUDA do HIP, systému založeného na C++, ktorý beží na grafických kartách AMD Radeon a Instinct.

Návrh sa objavil na fóre LLVM 21. decembra. Je to žiadosť o pripomienky, takže o ničom sa ešte nerozhodlo. Keď o nej Phoronix 24. decembra písal, k prijatiu nástroja sa zatiaľ nevyjadril žiadny vývojár LLVM.

## Prečo to AMD chce

LLVM je veľká zbierka technológií pre kompilátory s otvoreným zdrojovým kódom a HIPIFY je postavený na jej kompilátore jazykov C a C++ s názvom Clang. Dnes sa nachádza mimo hlavného projektu, vo vlastnej verzii LLVM, ktorú udržiava AMD.

AMD uvádza dva dôvody. Prvým je viditeľnosť, nástroj by našlo a používalo viac vývojárov. Druhým sú náklady na údržbu. Podľa príspevku sa hipify-clang zostavuje oproti aktuálnej hlavnej vetve LLVM a často prestane fungovať, keď sa v nej zmenia programové rozhrania. V hlavnom projekte by sa na také problémy prišlo skôr.

HIPIFY existuje viac než desať rokov. Phoronix medzi jeho používateľmi uvádza projekty PyTorch, TensorFlow, ONNX Runtime, LAMMPS a GROMACS.

## Čo by sa presunulo a čo nie

Návrh sa týka iba nástroja `hipify-clang`. Táto verzia analyzuje kód skutočným kompilátorom. Jednoduchší skript `hipify-perl` v ňom nie je a AMD uvádza, že o ukončení jeho podpory už rozhodlo bez ohľadu na odpoveď LLVM.

Spolu s nástrojom by sa presunula aj dokumentácia, ktorá k funkciám CUDA priraďuje ich náprotivky v HIP. AMD navrhuje zaradiť ho medzi doplnkové nástroje Clangu. Dnes podporuje verzie LLVM od 5.0, staršie by po presune vypadli.

## Čo AMD sľubuje

Veľké projekty sú opatrné pri kóde, o ktorý sa neskôr nikto nestará. AMD preto ponúka, že určí konkrétnu osobu z radov svojich inžinierov na údržbu HIPIFY bez časového obmedzenia a bude prevádzkovať servery na automatické testy. Sada testov podľa príspevku trvá pri jednej kombinácii verzií LLVM a CUDA menej než 20 sekúnd.

Najdôležitejšia otázka podľa príspevku znie, či má HIPIFY vôbec patriť do projektu LLVM. Umiestnenie a nastavenia zostavenia sú až na druhom mieste.

## Čo bude ďalej

Návrh teraz musí prediskutovať komunita LLVM, termín zdroje neuvádzajú. Ak ho odmietne, HIPIFY môže zostať vo vlastnom repozitári AMD, kde je aj dnes.

## Čo to znamená pre vašu firmu

Ak vaša firma prevádzkuje vlastný kód pre AI alebo vedecké výpočty na kartách Nvidia, aj od nástrojov ako HIPIFY závisí, aké ťažké by bolo používať tiež hardvér AMD. Presun do LLVM môže nástroj časom urobiť spoľahlivejším, dnes však nič nemení.

Ak používate skript `hipify-perl`, začnite testovať `hipify-clang`, pretože podpora skriptu sa končí. Nákup hardvéru nestavajte iba na automatickom prevode. Najprv preveďte časť vlastného kódu a potom na karte AMD overte výsledky aj rýchlosť.

Zdroje: [Fórum LLVM](https://discourse.llvm.org/t/llvm-dev-rfc-should-hipify-be-upstreamed-into-the-llvm-project/93256), [Phoronix](https://www.phoronix.com/news/AMD-HIPIFY-Upstream-LLVM-RFC)
