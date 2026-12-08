---
title: "Windows Autopatch bude predvolene inštalovať hotpatch aktualizácie"
description: "Zmena začne májovou aktualizáciou 2026 pre zariadenia v Intune."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, Windows]
date: 2026-03-10 16:15
---

Microsoft vo Windows Autopatch predvolene zapne bezpečnostné aktualizácie hotpatch na vhodných zariadeniach, takže bezpečnostné opravy začnú platiť bez reštartu. Help Net Security o zmene informoval 10. marca 2026. Týka sa zariadení spravovaných cez Microsoft Intune alebo Microsoft Graph API a prvé predvolené hotpatche prídu v máji 2026.

## Čo hotpatch robí

Bezpečnostné aktualizácie Windows bežne začnú platiť až po reštarte. Kým sa zariadenie nereštartuje, zostáva zraniteľné, hoci je aktualizácia stiahnutá. Hotpatch aplikuje opravy na kód v pamäti počas behu systému, takže ochrana funguje okamžite. Microsoft hotpatch pre klientske zariadenia Windows predstavil približne o rok skôr, organizácie ho však museli zapínať ručne.

Hotpatch reštarty úplne neodstraňuje. Microsoft raz za niekoľko mesiacov vydá základnú aktualizáciu, ktorá obsahuje všetky predchádzajúce opravy a vyžaduje reštart. Hotpatche medzi nimi sa potom dajú nainštalovať bez reštartu.

## Harmonogram

- **1. apríla 2026:** sprístupní sa nastavenie na odhlásenie pre celého tenanta.
- **Apríl 2026:** zariadenia nainštalujú základnú bezpečnostnú aktualizáciu, ktorá vyžaduje reštart.
- **Máj 2026:** vhodné zariadenia začnú dostávať aktualizácie hotpatch. Keďže apríl je základný mesiac, nasadenie sa začne 11. mája.

Zariadenie, ktoré nemá najnovší základ, ho najprv dostane s reštartom. Potom sa bezpečnostné opravy inštalujú bez reštartovania.

## Koho sa to týka

Nové predvolené nastavenie platí len pre zariadenia, ktoré ešte nemajú priradenú politiku kvalitatívnych aktualizácií. Existujúce nastavenia vrátane konfigurácií hotpatch, aktualizačných okruhov a odkladov zostávajú bez zmeny. Organizácie, ktoré hotpatch nechcú, ho môžu vypnúť pre konkrétne skupiny zariadení alebo celého tenanta, hoci Microsoft odporúča nechať ho zapnutý.

## Prínos

Podľa Microsoftu môže aplikovanie opráv bez čakania na reštart pomôcť organizáciám dosiahnuť 90-percentný súlad za polovičný čas. Vo veľkých firmách používatelia často odkladajú reštarty o niekoľko dní, čím zostávajú známe zraniteľnosti otvorené. Odstránenie väčšiny týchto reštartov toto okno skracuje.

## Prečo je to dôležité

Útočníci často začnú zneužívať čerstvo opravené chyby už pár dní po Patch Tuesday, takže čas medzi vydaním a inštaláciou je dôležitý. Tým, že sa hotpatch stáva predvoleným na spravovaných zariadeniach, Microsoft tlačí viac organizácií k uzavretiu tejto medzery, pričom správcom ponecháva kontrolu.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/microsoft-windows-autopatch-default-security-updates/), 10. marca 2026
