---
title: "Vyšiel Git 2.98 s rýchlejším pushom a príkazom squash, Git 3.0 je už blízko"
description: "Číslo verzie preskočilo z 2.56 na 2.98, aby bolo jasné, že sa blíži Git 3.0. Vydanie obsahuje 707 commitov od 161 prispievateľov."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, open-source, programming]
date: 2026-12-23 07:24
image: /articles/git-2-98-released/share-sk.jpg
---

Git 2.98 vyšiel 21. decembra ako ďalšia verzia systému na správu verzií s novými funkciami po Gite 2.56. Veľký skok v čísle je zámerný a naznačuje, že sa blíži Git 3.0. Podľa blogu GitHubu vydanie obsahuje 707 commitov od 161 prispievateľov, bez započítania zlúčení.

## Cesta ku Gitu 3.0

Ďalším bežným vydaním bude Git 2.99. Potom vyjdú tie isté opravy chýb v dvoch podobách. Git 3.0.0 prinesie opravy aj nové predvolené nastavenia, Git 2.99.1 iba opravy. Ak na nové nastavenia ešte nie ste pripravení, môžete istý čas zostať na vetve 2.99.

Hlavné zmeny plánované pre verziu 3.0:

- SHA-256 ako predvolený formát objektov v nových repozitároch
- reftable ako predvolený spôsob ukladania referencií v nových repozitároch
- Rust ako podmienka na zostavenie Gitu zo zdrojového kódu
- podľa Phoronixu aj predvolený názov vetvy "main" namiesto "master"

Presný dátum nie je určený. Načasovanie podľa blogu GitHubu ešte nie je definitívne.

## Spájanie commitov jedným príkazom

Experimentálny príkaz `git history` dostal podpríkaz `squash`. Ten spojí rozsah commitov do jedného a neskoršie commity naň znova nadviaže. Napríklad `git history squash HEAD~3..HEAD~1` zlúči dva commity, pričom ponechá autora staršieho a obsah novšieho.

Má aj obmedzenia. Zlúčenia zatiaľ nevie prehrať a pri konflikte sa ukončí, kým interaktívny rebase zastane a nechá vás konflikt vyriešiť. S voľbou `--dry-run` si vopred pozriete, ktoré referencie by sa zmenili.

## Rýchlejší push vo veľkých repozitároch

Keď Git prijíma nové commity, kontroluje, či nechýbajú objekty. Nové nastavenie `transfer.connectivityCheck` mu umožní prejsť iba zmenené časti. Predvolená zostáva úplná kontrola, rýchlejší režim si teda musíte zapnúť.

V syntetickom teste s 200 000 súbormi trval push so zmenou jedného súboru 19 až 20 milisekúnd, predtým to bolo 68 až 72 milisekúnd. GitHub už automatický režim interne používa. Uvádza, že v jedenástich veľkých repozitároch klesol procesorový čas tejto kontroly o 68 až 98 percent. Pri veľkých dávkach commitov však môže byť nový spôsob pomalší.

## Menšie zmeny, ktoré si môžete všimnúť

- `git blame` automaticky načíta súbor `.git-blame-ignore-revs`, takže commity, ktoré iba menia formátovanie, preskočíte bez ďalších volieb.
- `git status` pri zlúčení s konfliktom navrhuje príkaz `git merge --continue`.
- Lehoty platnosti reflogu, od verzie 2.50 omylom vymenené, sú opäť správne: 90 dní pre dostupné a 30 dní pre nedostupné záznamy.
- Opravená je chyba v úložisku reftable. Po páde systému sa mohlo stať, že Git nevidel žiadne referencie a čistenie potom mohlo zmazať všetky objekty.

## Čo to znamená pre vás

Bežný projekt môžete na verziu 2.98 aktualizovať bez osobitnej prípravy. Čas pred vydaním 3.0 využite na testovanie. Vytvorte si repozitár so SHA-256 a reftable a overte, či s ním funguje váš zostavovací server, editor a skripty. Ak si Git kompilujete sami, skontrolujte, či máte k dispozícii Rust. Vo veľmi veľkom repozitári skúste `git config transfer.connectivityCheck auto` a zmerajte rozdiel.

Zdroje: [Phoronix](https://www.phoronix.com/news/Git-2.98-Released), [GitHub Blog](https://blog.github.com/open-source/git/highlights-from-git-2-98/)
