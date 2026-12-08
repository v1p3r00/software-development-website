---
title: "Vývojár VeraCryptu varuje pred problémami so štartom Windows po zablokovaní účtu"
description: "Niektoré šifrované počítače nemusia naštartovať."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, open source, šifrovanie]
date: 2026-04-08 18:45
---

Vývoj open source nástroja na šifrovanie diskov VeraCrypt hlási, že Microsoft zablokoval účet používaný na podpisovanie jeho ovládačov a zavádzača pre Windows. Bez nového podpisu môžu mať používatelia Windows, ktorí si VeraCryptom šifrujú systémový disk, neskôr v tomto roku problém so štartom systému. TechCrunch o tom informoval 8. apríla 2026.

## Čo sa stalo

VeraCrypt udržiava Mounir Idrassi z Japonska. Podľa príspevku na fóre projektu na SourceForge z 30. marca Microsoft zrušil účet, ktorý projekt roky používal na podpisovanie ovládačov a zavádzača pre Windows. Podľa tohto príspevku neprišlo žiadne vysvetlenie, nebola možnosť odvolania a nedalo sa spojiť so živým človekom v Microsofte. Microsoft sa pre TechCrunch hneď nevyjadril.

Kým je účet zablokovaný, používatelia Windows nemôžu dostávať aktualizácie VeraCrypt. Verzií pre Linux a macOS sa to netýka.

## Problém so štartom

Väčšie riziko prináša plánovaná zmena certifikátov. Podľa projektu VeraCrypt môžu mať používatelia so šifrovaním systému po júli 2026 problém so štartom, pretože Microsoft zruší certifikačnú autoritu, ktorou bol podpísaný zavádzač VeraCrypt. Prepojený záznam na GitHube uvádza termín okolo konca júna.

Podľa projektu treba pre ďalšie fungovanie zavádzačov použiť novú certifikačnú autoritu Microsoftu. Bez prístupu k účtu nebude možné nový podpis na VeraCrypt použiť, a systém by sa potom nedal naštartovať. Podľa vyjadrenia by to pre VeraCrypt v podstate znamenalo rozsudok smrti.

Pre TechCrunch projekt zdôraznil, že momentálne nie sú známe žiadne bezpečnostné problémy.

## O VeraCrypte

VeraCrypt je nástupcom TrueCryptu a šifruje jednotlivé súbory, kontajnery aj celé systémové disky vrátane ochrany pred štartom Windows. Posledné vydanie pre Windows, 1.26.24, vyšlo v máji 2025 a jeho inštalátor bol stiahnutý takmer miliónkrát.

## Súčasť širšieho problému

VeraCrypt nie je sám. Zablokované vývojárske účty Microsoftu hlásia aj projekt WireGuard (Jason Donenfeld) a poskytovateľ VPN Windscribe, zrejme po overovacom procese v programe Windows Hardware Program. TechCrunch prípad prirovnal k zablokovanému účtu Apple (Paris Buttfield-Addison) zo začiatku roka, ktorý bol obnovený až po tom, čo sa príbeh rozšíril po internete.

Používatelia, ktorí sa spoliehajú na šifrovanie systému cez VeraCrypt, by mali sledovať oznámenia projektu a mať pripravený záchranný disk a zálohy.

Písali o tom aj: [TechCrunch o WireGuarde](https://techcrunch.com/2026/04/08/wireguard-vpn-developer-cant-ship-software-updates-after-microsoft-locks-account/)

Zdroj: [TechCrunch](https://techcrunch.com/2026/04/08/veracrypt-encryption-software-windows-microsoft-lock-boot-issues/), 8. apríla 2026
