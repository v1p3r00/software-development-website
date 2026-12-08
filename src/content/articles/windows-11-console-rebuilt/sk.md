---
title: "Konzola Windows 11 dostáva vyhľadávanie regex, obrázky Sixel a 10x rýchlosť"
description: "Zmeny prišli v zostave 29558 v kanáli Canary."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, Windows, vývojárske nástroje]
date: 2026-03-31 16:15
---

Microsoft robí najväčšiu prestavbu vstavanej konzoly Windows za posledné roky. Windows 11 Insider Preview Build 29558.1000, vydaný v kanáli Canary 30. marca 2026, prináša klasickému oknu konzoly rýchlejší výpis textu, nový vykresľovací engine, vložené obrázky a lepšiu prístupnosť. Help Net Security o zmenách informoval 31. marca 2026.

## Kód z Windows Terminal

Hostiteľ konzoly je okno, ktoré sa otvára pre Príkazový riadok, PowerShell a ďalšie programy príkazového riadka, ak sa nepoužíva Windows Terminal. Jeho kód je súčasťou open-source projektu Windows Terminal na GitHube. Microsoft teraz preberá mnohé príspevky komunity z tohto projektu do verzie, ktorá je súčasťou Windows.

## Čo je nové

- Nová voliteľná cesta vykresľovania založená na Atlas a Direct3D. Zapína sa hodnotou UseDx=1 (DWORD) v HKCU\Console. Pôvodný vykresľovač dostal podporu tučného písma.
- Výpis rolujúceho textu je podľa súvisiacej zmeny na GitHube v niektorých prípadoch až približne desaťkrát rýchlejší.
- Dialóg Hľadať podporuje regulárne výrazy.
- Pri vkladaní sa už nestrácajú znaky, ktoré výstupná kódová stránka nedokáže zobraziť. Išlo o dlhoročnú chybu.
- Podpora OSC 52, vďaka ktorej môžu programy príkazového riadka zapisovať priamo do schránky.
- Obrázky Sixel sa dajú zobraziť priamo v texte. Príkladom od Microsoftu je správca balíkov WinGet, ktorý v konzole zobrazuje ikony aplikácií.

## Prístupnosť a opravy

Microsoft prepísal starú integráciu Microsoft Active Accessibility a časti UI Automation. Okno histórie príkazov F7 a okná úpravy riadka F2 a F4 boli prerobené, aby lepšie fungovali s čítačkami obrazovky a inými emulátormi terminálu. „Snap on input“ je teraz predvolene zapnutý len pri aktívnom spracovaní virtuálneho terminálu a vo WSL a PowerShelli funguje spoľahlivejšie. Zadávanie cez Alt a numerickú klávesnicu už nesprávne neprekladá text v kódovej stránke 936 a obdĺžnikové kopírovanie cez Upraviť a Označiť opäť funguje správne.

## Ďalšie zmeny v builde

Build opravuje chybu overovania pri Azure Virtual Desktop, zrýchľuje nastavenia napájania v časti Systém, Napájanie a batéria, umožňuje nástroju chkdsk prijať cesty k zväzkom s medzerami, ak sú v úvodzovkách, a odstraňuje chybové hlásenie v Editore skupinovej politiky.

## Len pre odvážnych

Kanál Canary je najskorší a najmenej stabilný testovací okruh Microsoftu. Funkcie z neho sa do verejného vydania nemusia nikdy dostať a odchod z kanála vyžaduje čistú inštaláciu Windows 11.

## Prečo na tom záleží

Mnohí vývojári a správcovia stále denne používajú klasickú konzolu, často bez toho, aby si to všimli, napríklad keď nástroj otvorí vlastné okno. Rýchlejší výpis, moderné funkcie terminálu a lepšia podpora čítačiek obrazovky ju približujú k Windows Terminal a zároveň zachovávajú kompatibilitu so starými programami, ktoré od hostiteľa konzoly závisia.
Písali o tom aj: [Windows Insider Blog](https://blogs.windows.com/windows-insider/2026/03/30/announcing-windows-11-insider-preview-build-for-canary-channel-29558-1000/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/windows-11-console-upgrade-speed-boost/), 31. marca 2026
