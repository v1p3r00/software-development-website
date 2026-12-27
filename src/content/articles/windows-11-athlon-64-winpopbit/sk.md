---
title: "WinPOPBit 1.1 spustí Windows 11 26H2 aj na procesoroch AMD Athlon 64 z roku 2003"
description: "Bezplatný nástroj obchádza požiadavky Windows 11 na inštrukcie procesora. Microsoft ho nepodporuje a starý hardvér prináša aj ďalšie obmedzenia."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, hardware, windows-11, open-source]
date: 2026-12-27 07:48
image: /articles/windows-11-athlon-64-winpopbit/share-sk.jpg
---

Bezplatný nástroj WinPOPBit s otvoreným kódom už dokáže spustiť Windows 11 26H2 aj na niektorých z prvých 64-bitových procesorov pre PC z roku 2003. Za verziou 1.1 stojí Smu1zel, prispeli aj Bob Pony a ďalší. Informoval o tom 25. decembra web Wccftech.

Bob Pony na sieti X ukazuje výsledok s ešte novším systémom. Na počítači s procesorom AMD Athlon 64 3400+ a grafickou kartou Nvidia GeForce 6200 pre slot AGP beží Windows 11 27H2 Insider Build 29728. Takýto hardvér je starší ako Windows Vista.

## Prečo staré procesory nestačili

Windows 11 sa od verzie 24H2 spolieha na inštrukcie procesora s názvom POPCNT a SSE4.2. Na čipoch, ktorým chýbajú, sa systém vôbec nespustí.

Prvý WinPOPBit bol určený pre procesory, ktoré poznajú POPCNT, ale nie SSE4.2, napríklad AMD Phenom. Verzia 1.1 siaha hlbšie do minulosti. Zvláda aj čipy, ktorým chýba samotná inštrukcia POPCNT a niekoľko ďalších.

Nástroj upravuje systémové súbory Windows. Keď systém požiada o inštrukciu, ktorú procesor nepozná, úprava zachytí chybu a prácu vykoná softvérovo. Ak ju procesor pozná, tento krok sa vynechá.

## Ktoré čipy sú podporované

Zoznam podľa Wccftech teraz zahŕňa aj tieto procesory:

- Intel Core 2 Duo
- staršie modely AMD Athlon 64
- niektoré čipy Pentium 4 Prescott so 64-bitovou podporou

Na notebookovom procesore Athlon II M320 z roku 2009 údajne beží Windows 11 25H2. Nástroj funguje aj s viacerými vydaniami Windows 10 s dlhodobou podporou a s Windows 11 LTSC 2024. Procesory bez SSE4.1 potrebujú navyše niekoľko starších súborov z Windows 11 23H2.

## Obmedzenia

Softvérová náhrada inštrukcií spomaľuje počítač. Na čipoch triedy Core 2 Duo je to podľa Boba Ponyho znesiteľné a systém sa správa podobne ako Windows 10. Porovnávacie testy zverejnené neboli, takže sa to nedá overiť. Odporúča sa grafická karta s podporou DirectX 10 alebo novšia.

Stránka projektu na GitHube označuje nástroj za experimentálny a uvádza známe chyby. Niektoré dosky s čipovou sadou Nvidia nForce napríklad pri štarte zamrznú. Microsoft podľa nej tieto úpravy nepodporuje ani neschvaľuje.

Problémy môžu priniesť aj neskoršie aktualizácie Windows. Wccftech ich uvádza medzi rizikami spolu s chýbajúcimi ovládačmi a bezpečnostnými funkciami.

## Čo to znamená pre vás

Je to projekt pre ľudí, ktorých bavia staré počítače. Skúšajte ho na náhradnom stroji bez dôležitých údajov. Nepoužívajte ho tam, kde pracujete alebo sa prihlasujete do banky, pretože systém beží s upravenými súbormi a opravy závisia od dobrovoľníkov.

Ak chcete starý počítač používať každý deň, jednoduchšou voľbou býva nenáročná distribúcia Linuxu. Dostáva pravidelné aktualizácie a nepotrebuje upravené systémové súbory.

Zdroje: [Wccftech](https://wccftech.com/windows-11-26h2-can-now-run-on-23-year-old-amd-athlon-64-cpus-thanks-to-winpopbit-1-1/), [WinPOPBit na GitHube](https://github.com/Smu1zel/WinPOPBit)
