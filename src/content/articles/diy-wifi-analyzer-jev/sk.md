---
title: "Domáci analyzátor Wi-Fi nájde preťaženie a navrhne riešenie"
description: "Nástroj Roniho Bandiniho používa dosku s Linuxom, USB adaptér Wi-Fi a scapy."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Domáci elektronický pracovný stôl s nástrojmi a súčiastkami"
coverCredit: "Foto: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-správy, maker, elektronika]
date: 2026-10-31 19:15
---

Roni Bandini predstavuje vlastnoručne postavený analyzátor WiFi, ktorý počúva okolité siete, meria pokrytie a preťaženie a navrhuje, čo zmeniť. Zariadenie spája malý počítač s Linuxom s rozhodovacím AI modelom s názvom Jev. O projekte JEV WiFi Analyzer informoval web Hackaday 31. októbra 2026 v článku s podpisom Donald Papp.

https://www.youtube.com/watch?v=VluRIPXSZjU

## Hardvér

Podľa stránky projektu na GitHube analyzátor beží na jednodoskovom počítači ZimaBoard 2 so systémom Ubuntu Desktop a s USB adaptérom WiFi Alfa AWUS036H. Softvér automaticky prepne adaptér do monitorovacieho režimu, takže vidí prevádzku všetkých okolitých sietí bez pripojenia k nim.

## Ako meria

Program v Pythone prechádza kanálmi WiFi jeden po druhom. Na každom kanáli pomocou známej knižnice scapy na prácu s paketmi zbiera silu signálu, počet klientov a počet rámcov za sekundu. Podľa webu Hackaday zariadenie pasívne sleduje aktivitu WiFi, meria a profiluje pokrytie a preťaženie a navrhuje možné optimalizácie.

Terminálový panel zobrazuje aktuálny kanál, rámce za sekundu, prístupové body, priemernú silu signálu a zachytených klientov. Každé meracie okno sa ukladá aj ako súbor JSON na neskoršiu analýzu.

## Kde vstupuje AI

Analýzu dostáva Jev, rozhodovací model od firmy TypeSafe, ktorý projekt volá cez službu OpenRouter. Jev nie je chatbot. Hackaday uvádza, že vôbec nevie vytvárať text ani obrázky a vracia len čísla predstavujúce ohraničené rozhodnutia.

Pre každé okno program položí Jevu tri typované otázky a dostane štruktúrované odpovede:

- kvalita pokrytia na stupnici od mŕtvej zóny po výborný signál
- úroveň preťaženia: nízka, stredná, vysoká alebo kritická
- odporúčaný krok: nič, úprava vysielacieho výkonu, zmena plánu kanálov alebo pridanie hardvéru

Zachytávanie a výpočty robí Python, hodnotenie a klasifikáciu Jev. Článok na Hackaday priznáva, že AI nerobí nijako zvlášť hlboké analýzy, ale podľa štruktúrovaného výstupu sa dá ľahko konať.

## Obmedzenia

Stránka projektu jasne uvádza obmedzenia. Analyzátor sleduje len WiFi v pásme 2,4 GHz a nie je všeobecným spektrálnym analyzátorom. Medzi kanálmi prepína postupne, takže nikdy nesleduje všetky naraz. Sila signálu sa meria pri adaptéri, výsledky teda opisujú miesto, kde zariadenie stojí. Každá požiadavka na Jev navyše stojí malú sumu cez OpenRouter a panel priebežne ukazuje súčet.

## Prečo je to zaujímavé

Väčšina problémov s domácou WiFi sa dá zhrnúť na preplnený kanál, slabý signál v jednej izbe alebo router na zlom mieste. Komerčné nástroje existujú, ale táto stavba ukazuje, ako lacný hardvér a úzko zameraný AI model, ktorý vracia len čísla, dokážu premeniť surové rádiové dáta na jednoduché odporúčanie. Kód je open source pod licenciou GPL-3.0 a ukážkové video projektu je v španielčine.

Písali o tom aj [JevWiFiAnalyzer na GitHube](https://github.com/ronibandini/JevWiFiAnalyzer-).

Zdroj: [Hackaday](https://hackaday.com/2026/10/31/diy-wifi-analyzer-sniffs-out-congestion-and-coverage-issues-suggests-fixes/), 31. októbra 2026
