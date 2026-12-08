---
title: "Microsoft vydal LiteBox, open source knižničný OS v Ruste"
description: "Je určený na ochranu hosťovských jadier."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, open source, Rust]
date: 2026-02-05 11:15
---

Microsoft zverejnil LiteBox, open source knižničný operačný systém napísaný v jazyku Rust, ktorého hlavným cieľom je bezpečnosť. Help Net Security o vydaní informoval 5. februára 2026. Kód je na GitHube pod licenciou MIT.

## Čo je LiteBox

Microsoft opisuje LiteBox ako knižničný operačný systém zameraný na bezpečnosť, ktorý môže slúžiť ako bezpečné jadro na ochranu hosťovského jadra pomocou virtualizačného hardvéru. Knižničný operačný systém balí systémové služby, ktoré program potrebuje, do knižnice bežiacej spolu s programom, namiesto toho, aby sa spoliehal na úplné všeobecné jadro. Podľa popisu projektu je cieľom zúžiť rozhranie medzi programom a hostiteľom, čím sa zmenšuje priestor pre útok.

LiteBox vznikol v spolupráci s projektom Linux Virtualization Based Security (LVBS). Tam spúšťa bezpečnostne kritické funkcie v oddelenom, posilnenom prostredí, ktoré izoluje a chráni bežné hosťovské jadro. Microsoft zvolil Rust pre jeho pamäťovú bezpečnosť, ktorá vylučuje celé skupiny chýb bežných v kóde v C, napríklad pretečenie vyrovnávacej pamäte.

## Sever a juh

Návrh má dve strany. „Severné“ rozhranie smeruje k programom a je inšpirované knižnicami nix a rustix pre Rust, ktoré obaľujú systémové volania Unixu. „Južná“ strana je rozhranie platformy, ktoré spája LiteBox s prostredím, v ktorom beží. Ľubovoľnú severnú vrstvu možno kombinovať s ľubovoľnou južnou platformou.

Repozitár uvádza niekoľko možných použití:

- spúšťanie neupravených linuxových programov vo Windows
- izolácia linuxových aplikácií v Linuxe
- spúšťanie programov v dôverných virtuálnych strojoch AMD SEV-SNP
- spúšťanie dôveryhodných aplikácií OP-TEE v Linuxe
- beh na LVBS

## Skoré štádium

Podľa popisu sa projekt stále rýchlo mení a rozhrania sa môžu pred stabilným vydaním zmeniť. Microsoft odporúča, aby ten, kto potrebuje dlhodobú stabilitu, počkal na stabilné vydanie alebo bol pripravený prispôsobiť sa aktualizáciám.

Písali o tom aj: [GitHub: microsoft/litebox](https://github.com/microsoft/litebox)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/02/05/microsoft-litebox-security-focused-open-source-library-os/), 5. februára 2026
