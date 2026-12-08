---
title: "Firewall Little Snitch z macOS je teraz aj na Linuxe"
description: "Sieťový monitor ukazuje, kam sa aplikácie pripájajú, a umožňuje ich blokovať."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, bezpečnosť, súkromie]
date: 2026-04-08 23:15
---

Rakúska firma Objective Development, ktorá stojí za monitorom siete Little Snitch pre macOS, vydala verziu pre Linux. Ukazuje, ktoré programy sa pripájajú na internet, a umožňuje ich blokovať pomocou pravidiel. OMG! Ubuntu o vydaní informoval 8. apríla 2026.

## Ako funguje

Little Snitch for Linux je napísaný v Ruste a na zachytávanie sieťovej komunikácie na úrovni jadra používa eBPF. Ukazuje, ktoré procesy otvárajú sieťové spojenia a kam sa pripájajú, a používatelia môžu vytvárať pravidlá na ich povolenie alebo blokovanie.

Na rozdiel od verzie pre Mac používa linuxová aplikácia namiesto natívneho okna webové rozhranie. Dá sa tak sledovať aj vzdialený počítač, napríklad domáci server s Nextcloudom alebo mediálny server, z akéhokoľvek zariadenia s prehliadačom.

## Prečo vznikol

Linuxová verzia vznikla v Objective Development (Christian Starkjohann) po inštalácii Linuxu na starý hardvér, keď systém bez Little Snitch pôsobil „nahý“. Existujúce nástroje vrátane open source OpenSnitch neponúkali to, čo projekt hľadal.

## Nástroj na súkromie, nie na bezpečnosť

Objective Development na rozdiel od pôvodnej verzie pre macOS opisuje linuxovú verziu ako pomôcku pre súkromie, nie bezpečnostný nástroj. Dôvody sú technické. Programy eBPF majú prísne limity prostriedkov, procesy môžu monitorovanie obísť a priradiť sieťové pakety k procesom, ktoré ich poslali, je na Linuxe ťažké.

## Čo zistil na Ubuntu

Počas týždňového testu na štandardnej inštalácii Ubuntu zachytil vývoj deväť systémových procesov, ktoré sa pripájali na internet, oproti viac ako sto na macOS. Firefox sa pri spustení pripojil k reklamným a telemetrickým serverom Mozilly a Visual Studio Code tiež posielal telemetriu. LibreOffice počas používania nevytvoril žiadne sieťové spojenie.

## Požiadavky a licencia

Little Snitch for Linux potrebuje jadro 6.12 alebo novšie s podporou BTF, teda Ubuntu 25.04 alebo novšie. Balíky Deb sú dostupné pre x86-64, ARM64 a 64-bitový RISC-V.

Aplikácia je zadarmo na stiahnutie aj používanie. Nie je úplne open source: komponent eBPF v jadre a používateľské rozhranie sú otvorené, backend je uzavretý. Firma ju opisuje ako bezplatnú, funkčnú a otvorenú tam, kde na tom záleží. Stiahnuť sa dá z webu Objective Development.

## Prečo na tom záleží

Monitorovanie siete bolo na linuxovom desktope v porovnaní s macOS dlho slabým miestom. Vyladený nástroj od zavedeného vývojára dáva používateľom Linuxu jednoduchý spôsob, ako vidieť, čo ich softvér posiela, aj keď by sa naň nemali spoliehať ako na firewall proti odhodlanému malvéru.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/little-snitch-linux), 8. apríla 2026
