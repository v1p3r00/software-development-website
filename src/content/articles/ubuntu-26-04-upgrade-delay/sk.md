---
title: "Ubuntu odkladá upgrade z 24.04 na 26.04 na september"
description: "Canonical chce najprv opraviť chyby v rust-coreutils."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-08-31 18:15
---

Canonical odložil priame aktualizácie z Ubuntu 24.04 LTS na Ubuntu 26.04 LTS. Používatelia predchádzajúceho dlhodobého vydania nemali ponuku na aktualizáciu dostať ako zvyčajne s vydaním Ubuntu 26.04.1, ale až od začiatku septembra. Server OMG! Ubuntu o odklade informoval 31. augusta 2026.

## Prečo odklad

Rozhodnutie vysvetľuje oznámenie Ubuntu 26.04.1 LTS v konferencii ubuntu-announce od Olivera Reicheho z Canonicalu. Čas navyše je potrebný na začlenenie spätných opráv, ktoré riešia regresie v novej verzii rust-coreutils. Ubuntu 26.04 je prvé LTS vydanie, ktoré klasické GNU coreutils, teda základné nástroje príkazového riadka ako ls, cp a cat, nahrádza prepisom v jazyku Rust. Chyby v týchto nástrojoch môžu pokaziť skripty aj samotný proces aktualizácie.

Vo všeobecnosti musí aktualizácia z jedného LTS vydania na ďalšie presunúť tisíce prepojených balíkov naprieč dvoma rokmi zmien. Opravy niekedy musia prísť do starého vydania, do nového alebo do oboch. Keďže LTS vydania sú o stabilite, Canonical tieto aktualizácie testuje dôkladnejšie, aby zachytil aj zriedkavé hraničné prípady.

## Koho sa to týka

Používatelia Ubuntu 25.10 môžu na 26.04 prejsť od apríla. Odklad sa týka len ľudí na 24.04 LTS, ktorí ponuku na aktualizáciu zvyčajne dostanú s prvým bodovým vydaním, teraz 26.04.1. Ubuntu 24.04 má podporu ešte roky, takže sa netreba ponáhľať.

## Aktualizácia napriek tomu

Kto chce aktualizovať skôr, môže použiť vývojový prepínač:

`sudo do-release-upgrade -d`

OMG! Ubuntu upozorňuje, že táto cesta zatiaľ nie je oficiálne podporovaná a nesie riziká. Pred každou aktualizáciou vydania je rozumné urobiť zálohu.

## Čo sa stalo potom

Článok bol neskôr aktualizovaný: aktualizácie z 24.04 LTS na 26.04 LTS sa spustili 29. septembra 2026, neskôr než pôvodne uvádzaný začiatok septembra.

## Prečo je to dôležité

Väčšina používateľov Ubuntu na desktopoch aj serveroch zostáva na LTS vydaniach a prechádza len z jedného LTS na ďalšie. Neúspešná aktualizácia na serveri môže znamenať výpadok, takže niekoľko týždňov odkladu je rozumná cena za menej prekvapení. Prípad ukazuje aj praktickú cenu prechodu Ubuntu na základné nástroje v Ruste, ktoré majú zlepšiť bezpečnosť pamäte, no v kompatibilite ešte doháňajú.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-2404-to-2604-upgrade-delay), 31. augusta 2026
