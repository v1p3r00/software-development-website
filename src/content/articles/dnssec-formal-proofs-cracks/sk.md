---
title: "Formálne dôkazy odhalili dlhoročné medzery v DNSSEC"
description: "Platný podpis neznamená vždy dôveryhodnú odpoveď."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, výskum, DNS]
date: 2025-12-23 08:45
---

Formálna analýza DNSSEC odhalila slabiny, ktoré nevyplývajú z chýb v kóde, ale zo samotných pravidiel protokolu. Help Net Security 23. decembra 2025 informoval o výskume Palo Alto Networks, Purdue University, University of California v Irvine a University of Texas v Dallase.

## Matematický model DNSSEC

DNSSEC dopĺňa DNS o kryptografické podpisy, aby resolvery mohli overiť pravosť odpovedí. Tím namiesto hľadania jednotlivých chýb postavil matematický model protokolu s názvom DNSSECVerif pomocou metód formálnej verifikácie, ktoré sa bežne používajú pri analýze kryptografických protokolov. Model zahŕňa resolvery, autoritatívne servery, cache a súbežné dotazy.

## Hlavná chyba

Najväčší problém sa objavuje v zónach, ktoré miešajú NSEC a NSEC3, dva mechanizmy, ktorými DNSSEC dokazuje, že meno neexistuje. Štandardy to nezakazujú. Resolver potom môže prijať dôveryhodne vyzerajúci dôkaz NSEC3 a ignorovať záznam NSEC, ktorý mu odporuje. BIND, Unbound, PowerDNS, Knot aj Technitium si zavádzajúce záznamy uložili do cache. Žiadny hneď nevrátil zlú odpoveď, no znečistená cache môže neskôr viesť k odopretiu služby.

## Meranie na internete

Výskum zahŕňal viac ako 2,2 milióna otvorených resolverov. Mnohé prijímali oba typy odpovedí a takéto dotazy spôsobovali oveľa viac chýb SERVFAIL a časových limitov, čo zaťažuje resolvery a môže zosilniť útoky.

Autori odporúčajú vyhnúť sa zmiešanému nasadeniu NSEC a NSEC3 a štandardizačné orgány by mali túto konfiguráciu označiť za nebezpečnú.

Písali o tom aj: https://arxiv.org/pdf/2512.11431

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/23/dnssec-validation-risks-research/), 23. decembra 2025
