---
title: "Používateľ tvrdí, že podpora Microsoftu aktivovala platený Windows 11 pirátskym skriptom"
description: "Podľa príspevku na Reddite spustil technik skript skupiny Massgrave pri vzdialenom pripojení. Tvrdenie nie je overené a reakcia Microsoftu nie je známa."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, software, windows]
date: 2026-12-31 07:27
image: /articles/microsoft-support-massgrave-script/share-sk.jpg
---

Používateľ Redditu tvrdí, že technik podpory Microsoftu aktivoval jeho originálny Windows 11 Pro neoficiálnym skriptom, aký sa bežne používa na obchádzanie licencií Windows. Informoval o tom 29. decembra 2026 web Wccftech. Príbeh stojí na slovách jediného človeka, ktorý v komunite r/microsoftsucks vystupuje ako Chrysis_Manspider. Článok neobsahuje snímky obrazovky ani vyjadrenie Microsoftu.

## Čo používateľ opisuje

Problém sa začal po aktualizácii BIOS-u, teda základného softvéru základnej dosky. Windows 11 Pro potom prestal uznávať aktiváciu, hoci licencia je podľa používateľa platná.

Nasledoval kontakt s podporou Microsoftu. Technik nedokázal problém vyriešiť v textovom čete a prešiel na vzdialené pripojenie, pri ktorom môže podpora ovládať počítač zákazníka. Po kontrole niekoľkých nastavení vraj otvoril PowerShell, nástroj Windows na zadávanie príkazov, a spustil príkaz, ktorý stiahne skript z internetu a hneď ho vykoná.

Windows sa potom aktivoval. Adresa v príkaze podľa používateľa patrila skupine Massgrave, ktorá je známa neoficiálnymi nástrojmi na aktiváciu Windows.

## Dve výhrady

Používateľ kritizuje dve veci. Platiaci zákazník dostal náhradné riešenie, ktoré nepochádza od Microsoftu, a skutočnú príčinu, nesúlad licencie s hardvérom po aktualizácii BIOS-u, nikto neriešil. Druhou je bezpečnosť, lebo takýto príkaz spustí čokoľvek, čo cudzia stránka práve pošle.

Podľa príspevku podal používateľ na Microsoft oficiálnu sťažnosť. Nie je známe, či sa ňou firma zaoberala.

## Podobný prípad z roku 2023

Tvrdenie pripomína prípad z marca 2023. Vtedy zákazník uviedol, že podpora Microsoftu aktivovala jeho Windows 10 pomocou cracku. Písali o tom BleepingComputer, ghacks, Neowin a ďalšie weby. Wccftech považuje novú správu za znak toho, že niektorí pracovníci podpory stále siahajú po neoficiálnych skriptoch ako po rýchlom riešení. Z dvoch jednotlivých prípadov sa nedá zistiť, ako často sa to deje.

## Čo to znamená pre vašu firmu

Takto aktivovaný počítač môže vyzerať v poriadku, firma však nemá istotu, čo sa na ňom spustilo. Ťažko sa to môže vysvetľovať aj pri softvérovom audite.

- **Pred aktualizáciou BIOS-u alebo výmenou základnej dosky prepojte licenciu s kontom Microsoft.** Poradca pri riešení problémov s aktiváciou vo Windows s týmto prepojením pri zmene hardvéru pracuje.
- **Doklad o kúpe a produktové kľúče majte na jednom mieste,** mimo počítača, ku ktorému patria.
- **Sledujte vzdialené pripojenie.** Pred spustením príkazu sa opýtajte, čo robí. Ak načítava niečo z adresy, ktorá nepatrí Microsoftu, spojenie ukončite.
- **Žiadajte riadne riešenie.** Pri platnej licencii by podpora mala vedieť Windows aktivovať alebo vydať nový kľúč. Požiadajte o postúpenie prípadu na vyššiu úroveň.
- **Ak sa takýto skript na pracovnom počítači už spustil,** povedzte to svojmu správcovi IT. Najistejšia je čistá inštalácia z médií Microsoftu.

Pozor aj na ľudí, ktorí volajú v mene Microsoftu. Falošná podpora využíva rovnaký druh vzdialeného pripojenia, preto nadväzujte kontakt len cez oficiálnu stránku podpory.

Zdroj: [Wccftech](https://wccftech.com/microsoft-support-uses-massgrave-script-activate-windows-11-pro/), [ghacks](https://www.ghacks.net/2023/03/17/did-microsoft-crack-a-customers-windows-10-to-activate-it/), [Neowin](https://www.neowin.net/news/user-claims-microsoft-support-activated-their-windows-10-copy-with-pirated-script)
