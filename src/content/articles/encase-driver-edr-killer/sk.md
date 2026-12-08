---
title: "Starý ovládač EnCase zneužívajú na vypnutie 59 bezpečnostných nástrojov"
description: "Jeho certifikát odvolali pred vyše desiatimi rokmi, no stále sa načíta."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, malvér, Windows]
date: 2026-02-05 14:15
---

Útočníci použili ovládač zo starého forenzného nástroja na vypnutie bezpečnostného softvéru pred plánovaným útokom ransomvéru. Help Net Security 5. februára 2026 informoval, že tím bezpečnostnej firmy Huntress našiel nový EDR killer, ktorý dokáže zastaviť 59 produktov na ochranu koncových bodov. Využíva ovládač jadra z EnCase, softvéru na digitálnu forenznú analýzu pôvodne z dielne Guidance Software. Certifikát ovládača vypršal a bol zrušený pred viac ako desiatimi rokmi.

## Ako prebiehal prienik

Podľa Huntress sa útočníci prihlásili do SonicWall SSL VPN obete pomocou už skôr ukradnutých prihlasovacích údajov. Po zamietnutom pokuse nasledovalo asi o minútu úspešné prihlásenie z inej IP adresy. V sieti potom robili prieskum vrátane ping skenovania a sondovania SMB a nakoniec nasadili EDR killer.

Nástroj v sebe ukrýva ovládač pomocou vlastného kódovania. Každý bajt nahrádza jedno z 256 anglických slov, takže dáta nevyzerajú náhodne pre bezpečnostné nástroje, ktoré merajú entropiu. Po dekódovaní sa ovládač zapíše na disk ako `OemHwUpd.sys` do priečinka, ktorý napodobňuje súčasť od výrobcu hardvéru, s časovými údajmi skopírovanými zo skutočného systémového súboru. Potom sa zaregistruje ako služba jadra s názvom „OEM Hardware HAL Service“, takže sa načíta pri každom reštarte.

## Ukončenie chránených procesov

Ovládač EnCase ponúka rozhranie, cez ktoré môžu podľa tímu Huntress procesy v používateľskom režime ukončiť ľubovoľný iný proces. Malvér ho využíva na ukončenie bezpečnostných agentov z režimu jadra a obchádza tak Protected Process Light, funkciu Windows, ktorá tieto procesy bežne chráni. Podľa Huntress bol útok zastavený skôr, ako sa ransomvér nasadil.

## Prečo sa starý ovládač stále načíta

Kontrola podpisov ovládačov vo Windows blokuje nepodpísané alebo upravené ovládače, zoznamy zrušených certifikátov však nekontroluje. Microsoft navyše povoľuje načítať ovládače podpísané pred 29. júlom 2015, ak vedú k podporovanej certifikačnej autorite s krížovým podpisom. Podľa tímu Huntress bol certifikát ovládača EnCase vydaný 15. decembra 2006, teda dávno pred týmto dátumom. Zoznam zraniteľných ovládačov od Microsoftu obsahuje len ovládače, ktorých zneužitie je už známe.

## Čo môžu urobiť obrancovia

Huntress a Help Net Security odporúčajú viacfaktorové overenie pri každom vzdialenom prístupe, pravidelnú kontrolu záznamov VPN a zapnutie funkcie Memory Integrity (HVCI), aby sa zoznam blokovaných ovládačov od Microsoftu skutočne uplatňoval. Ďalšími krokmi sú Windows Defender Application Control s pravidlami Microsoftu na blokovanie ovládačov, pravidlo Attack Surface Reduction proti zneužívaniu zraniteľných podpísaných ovládačov a upozornenia na nové služby s názvami pripomínajúcimi hardvér, ktoré vznikli mimo bežného nasadzovania.

Písali o tom aj: [Huntress](https://www.huntress.com/blog/encase-byovd-edr-killer)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/02/05/edr-killer-vulnerable-encase-driver/), 5. februára 2026
