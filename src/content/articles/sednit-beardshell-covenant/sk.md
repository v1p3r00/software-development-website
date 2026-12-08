---
title: "ESET spája špionáž Sednitu proti ukrajinskej armáde s dvomi implantátmi"
description: "BeardShell a Covenant sa používajú najmenej od apríla 2024."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, APT]
date: 2026-03-10 13:15
---

Ruská štátom podporovaná hackerská skupina Sednit špehuje ukrajinských vojakov najmenej od apríla 2024 pomocou sady nástrojov postavenej na dvoch implantátoch, BeardShell a Covenant, uvádza výskum slovenskej bezpečnostnej firmy ESET. Help Net Security o zisteniach informoval 10. marca 2026. Každý implantát používa na komunikáciu iného poskytovateľa cloudového úložiska, takže operácia prežije, aj keď jeden kanál vypnú.

## Kto je Sednit

Sednit, známy aj ako APT28 alebo Fancy Bear, patrí medzi najznámejšie ruské skupiny kybernetickej špionáže. Americké ministerstvo spravodlivosti ho v roku 2016 spojilo s jednotkou 26165 GRU, ruskej vojenskej rozviedky.

## Začiatok: SlimAgent

Vyšetrovanie siaha do apríla 2024, keď ukrajinský tím pre počítačové incidenty CERT-UA našiel na ukrajinskom vládnom počítači nástroj SlimAgent. SlimAgent zaznamenáva stlačenia kláves, robí snímky obrazovky a zbiera obsah schránky.

ESET našiel staršie podobné vzorky, ktoré boli nasadené už v roku 2018 proti vládnym inštitúciám v dvoch európskych krajinách. Podľa výskumného tímu sa SlimAgent zrejme vyvinul z modulu keyloggera v zadných vrátkach Xagent, ktoré Sednit používal výhradne viac ako šesť rokov.

## BeardShell

BeardShell sa našiel na tom istom ukrajinskom počítači v roku 2024. Spúšťa príkazy PowerShell v prostredí .NET a ako riadiaci kanál používa cloudové úložisko Icedrive, takže jeho prevádzka vyzerá ako bežné používanie cloudu. ESET s vysokou istotou pripisuje BeardShell Sednitu, pretože používa zriedkavú techniku zahmlievania kódu, ktorá sa objavila aj v iných nástrojoch skupiny, a našiel sa spolu so SlimAgentom. Implantát sa používal v rokoch 2025 a 2026 najmä pri dlhodobých operáciách proti ukrajinským vojakom.

## Covenant

Covenant je otvorený .NET framework na fázu po prieniku s viac ako 90 vstavanými úlohami, napríklad krádežou dát, sledovaním cieľa a pohybom po sieti. Sednit ho od roku 2023 upravuje a používa ako hlavný špionážny implantát. BeardShell slúži ako záloha pre prípad, že cloudovú infraštruktúru Covenantu odstavia.

V roku 2025 ESET pri analýze cloudových úložísk Covenantu našiel počítače, ktoré boli sledované viac ako šesť mesiacov. Podľa CERT-UA Sednit v januári 2026 nasadil Covenant v cielených phishingových kampaniach, ktoré zneužívali zraniteľnosť CVE-2026-21509.

## Kontinuita v tíme

ESET upozorňuje, že nástroje zdieľajú kód a techniky s malvérom Sednitu z 2010-tych rokov, čo naznačuje, že aspoň časť rovnakého vývojového tímu stále pracuje.

## Prečo je to dôležité

Využitie legitímnych cloudových úložísk ako riadiaceho kanála sťažuje odhalenie, pretože úplné zablokovanie takých služieb často nie je možné. Viacvrstvová stavba so záložným implantátom pre prípad výpadku hlavného ukazuje, koľko úsilia Sednit vkladá do dlhodobého prístupu k ukrajinským vojenským cieľom. Obrancovia môžu podľa zistení ESET hľadať oba implantáty aj ich cloudovú prevádzku.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/sednit-espionage-toolkit-stealing-data/), 10. marca 2026
