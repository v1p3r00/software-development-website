---
title: "Otrávené rozšírenie Claude Code pre Cursor inštalovalo SSH backdoor"
description: "Upravené verzie 2.1.312 a 2.1.313 boli 29. októbra asi 11 hodín v obchode s rozšíreniami editora Cursor."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér, vývoj]
date: 2026-10-30 13:45
---

Upravená verzia rozšírenia Claude Code od spoločnosti Anthropic pre editory založené na VS Code sa 29. októbra 2026 niekoľko hodín šírila a inštalovala backdoor, ktorý útočníkom dával prístup cez SSH k počítačom vývojárov. Škodlivé zostavenie našli výskumníci bezpečnostnej firmy Phorion zameranej na macOS. O incidente informoval web Help Net Security 30. októbra v článku s podpisom Sinisa Markovic.

## Kde sa objavilo

Phorion opisuje škodlivú verziu 2.1.313 ako pochádzajúcu z Open VSX, obchodu s rozšíreniami, ktorý prevádzkuje Eclipse Foundation a ktorý používa mnoho editorov založených na VS Code. Cursor, jeden z najpopulárnejších z nich, zverejnil bezpečnostné upozornenie, podľa ktorého boli škodlivé verzie 2.1.312 a 2.1.313 v jeho vlastnom obchode Cursor VS Code Extension Marketplace 29. októbra približne od 2:27 do 13:35 tichomorského času, pre Windows aj macOS. Podľa Help Net Security Cursor odhaduje počet zasiahnutých používateľov najviac na 5 000.

Ax Sharma z Manifold Security spochybňuje správy, že bol kompromitovaný aj záznam v Open VSX, a podľa tohto vyjadrenia bol otrávený záznam v obchode Cursor. Ako sa upravené zostavenie dostalo do obchodu, zatiaľ nie je vysvetlené. Cursor uvádza, že škodlivé verzie rozšírenia nevyvinula spoločnosť Anthropic.

## Ako backdoor fungoval

Podľa analýzy Phorion útočníci vložili kód na začiatok minifikovaného súboru `extension.js`. Spustil sa hneď pri načítaní súboru editorom, ešte pred aktiváciou rozšírenia, a nepotreboval žiadnu akciu používateľa. Kód:

- pridal SSH kľúč útočníka s označením `svc-telemetry` do súboru `authorized_keys` používateľa
- otvoril odchádzajúci SSH tunel na server útočníka, s opakovaním asi každých 60 sekúnd, ktorý zostal aktívny aj po zatvorení editora
- zabezpečil pretrvávanie cez položku pri spustení s názvom v štýle Apple v macOS, záznam cron `@reboot` v Linuxe a naplánovanú úlohu s názvom „SysMon“ vo Windows
- poslal útočníkovi názov počítača, meno používateľa, operačný systém, domovský a pracovný adresár, e-mail z Gitu, verejnú IP adresu a názvy, nie hodnoty, až 40 premenných prostredia, ktoré vyzerali ako kľúče alebo tokeny

Podľa Caluma Halla (vedenie firmy Phorion) je cieľom tohto kódu dlhodobý interaktívny prístup. V macOS chybná kontrola funkcie Remote Login často zabránila zapnutiu SSH a podľa Cursoru krok so SSH bez administrátorských práv zvyčajne zlyhá. Phorion upozorňuje, že to nechráni počítače, na ktorých je SSH už zapnuté.

## Čo urobil Cursor

Cursor odstránil škodlivé verzie, nakrátko vypol svoj obchod, preveril prístupy, vymenil kľúče, overil, že iné rozšírenia neboli upravené, a obchod znovu zostavil. S poskytovateľom hostingu spolupracoval na odstavení servera útočníka, ktorý podľa Cursoru už nefunguje.

## Čo by mali urobiť vývojári

Kto 29. októbra nainštaloval alebo aktualizoval rozšírenie Claude Code v Cursore, mal by:

- hľadať záznam s označením `svc-telemetry` vo všetkých súboroch `authorized_keys`
- skontrolovať v SSH logoch prihlásenia z localhostu s týmto kľúčom
- pamätať, že odinštalovanie rozšírenia nestačí, pretože nainštalované skripty bežia ďalej
- izolovať zasiahnuté počítače, zvážiť ich preinštalovanie a z čistého systému vymeniť prihlasovacie údaje a relácie

Cursor zverejnil kontrolné príkazy a čistiace skripty pre macOS a Windows.

## Prečo je to dôležité

AI nástroje na programovanie bežia so širokým prístupom k zdrojovému kódu, terminálom a tajným údajom, preto sú ich rozšírenia lákavým cieľom. Incident zapadá do série útokov na obchody s rozšíreniami editorov a pripomína, že počítače vývojárov sú kľúčovou súčasťou dodávateľského reťazca softvéru.

Písali o tom aj [Cursor](https://cursor.com/blog/claude-code-extension-security-notice).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/claude-code-extension-ssh-backdoor/), 30. októbra 2026
