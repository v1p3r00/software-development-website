---
title: "Ansible Galaxy je po bezpečnostnom incidente mimo prevádzky: overte si sťahovania od 7. decembra"
description: "Tím Ansible potvrdil incident vo svojom verejnom registri. Upravenú kolekciu zatiaľ nikto neidentifikoval, vyšetrovanie však pokračuje."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, security, supply-chain, ansible]
date: 2026-12-29 07:49
image: /articles/ansible-galaxy-registry-breach/share-sk.jpg
---

Verejný register automatizačných balíkov Ansible Galaxy je od 26. decembra 2026 pre bezpečnostný incident nedostupný. Komunitný tím Ansible incident potvrdil 28. decembra na svojom fóre. Bezpečnostná firma Lava tvrdí, že útočník prenikol do produkčných systémov registra už 7. decembra cez dovtedy neznámu chybu.

Podľa správ z 28. decembra zatiaľ nikto nepreukázal, že by bola zmenená niektorá verejne používaná kolekcia. Nikto to však ani nevylúčil a termín návratu stránky nie je známy.

Ansible automaticky nastavuje a spravuje servery a vyvíja ho spoločnosť Red Hat. Z Galaxy si používatelia sťahujú hotové stavebné diely, takzvané kolekcie a roly. Často bežia s právami správcu, takže podvrhnutý diel by mohol spôsobiť vážne škody.

## Čo je potvrdené

Oficiálnych informácií je málo. Vedenie komunity Ansible podľa príspevku na fóre vie o bezpečnostnom incidente, ktorý sa týka Galaxy. Príspevok 26. decembra hovoril ešte o údržbe a 28. decembra o 14:20 UTC bol aktualizovaný.

Tím stránku odpojil, vymenil prihlasovacie údaje a zneplatnil všetky relácie v Galaxy. Počas vyšetrovania zostane register offline. Podľa odpovede z 27. decembra sa termín obnovy nedá odhadnúť.

Aktualizácie, ktoré sme čítali, neopisujú, ako sa útočník dostal dnu, k čomu mal prístup a či sa zmenil nejaký obsah. Používateľom nedávajú ani pokyny.

## Čo hovoria bezpečnostné firmy

**Lava** uvádza, že prienik objavila 26. decembra a v ten istý deň informovala Red Hat. Ten podľa nej hlásenie potvrdil a prípad vyšetruje. Technické podrobnosti firma zatiaľ nezverejňuje. Píše, že sa ešte nevie, či bola niektorá kolekcia upravená.

**StepSecurity** urobila vlastnú analýzu. Vo verejnom zrkadle našla 14 nahratí z jedného menného priestoru Galaxy, ktoré 7. decembra prebehli v priebehu 11 minút. Nahraný kód podľa jej výkladu bežal v importnom systéme Galaxy a hľadal cloudové kľúče, hash hesla správcu a prihlasovacie tokeny GitHub patriace používateľom. Či za tým stojí majiteľ menného priestoru alebo niekto, kto ovládol jeho účet, sa z údajov nedá určiť.

StepSecurity s odkazom na verejné správy píše aj to, že útočník získal kľúče do cloudu Amazonu a prihlasovacie údaje správcu. Príspevok Ansible to nespomína. Vysvetlenie príčiny od StepSecurity spoločnosť Red Hat nepotvrdila.

## Našli sa škodlivé verzie

StepSecurity získala 1 026 verzií z 318 kolekcií, ktoré vyšli od 7. do 26. decembra. V žiadnej kolekcii, ktorú by si používateľ inštaloval, podľa nej škodlivú zmenu nenašla.

- 374 verzií sa zhodovalo so zdrojovým kódom od autorov.
- 652 verzií sa porovnalo s predchádzajúcou verziou a v 648 z nich išlo o bežnú údržbu.
- Tri zo zvyšných štyroch pochádzali z menného priestoru, ktorý sa sám označuje za bezpečnostný výskum.
- Štvrtá, `os_migrate.vmware_migration_kit` 2.4.0, obsahuje skompilované programy, ktoré sa tímu nepodarilo spojiť so zdrojovým kódom. Otázka je otvorená a manipuláciu to nedokazuje.

Kontrola má svoje hranice. Deväť vymenených archívov sa nepodarilo získať a roly sa rovnakým spôsobom overiť nedali. Zvonka nevidno ani to, či Galaxy neposielal vybraným používateľom iné súbory.

## Čo urobiť teraz

1. **Spíšte, čo ste od 7. decembra stiahli z Galaxy.** Zahrňte automatické zostavenia, kontajnerové obrazy, zrkadlá, vyrovnávacie pamäte aj staršie verzie stiahnuté znova.
2. **Uchovajte stopy.** Nemažte logy, archívy ani vyrovnávacie pamäte a svoje zrkadlo zatiaľ znova nesynchronizujte.
3. **Porovnajte súbory s Git repozitárom autora** pri zodpovedajúcom vydaní. Offline režim príkazu `ansible-galaxy collection verify` nestačí, lebo podvrhnutý balík si môže niesť vlastné zhodné kontrolné súčty.
4. **Zrušte aplikácii Ansible Galaxy prístup v nastaveniach GitHubu,** ak ste sa do Galaxy niekedy prihlásili cez GitHub. Ak kolekcie publikujete, vymeňte aj tokeny API pre Galaxy.
5. **Ak niečo nesedí a neviete to vysvetliť,** považujte každý stroj, ktorého sa automatizácia dotkla, za možno napadnutý a vymeňte heslá a kľúče, ku ktorým mala prístup.
6. **Keď sa Galaxy vráti,** počkajte na zistenia Red Hatu a až potom všetko sťahujte nanovo.

Pevne zadané číslo verzie vás tu neochráni. Číslo nedokazuje, že súbor za ním zostal rovnaký.

Ak prevádzkujete vlastný server Galaxy alebo súkromný Automation Hub, prečítajte si odporúčanie StepSecurity na vypnutie jedného kroku importu. Zmena, ktorú Red Hat urobil v kóde 27. decembra, sa podľa firmy týka toho istého kroku. Či bol zasiahnutý aj Automation Hub, ktorý prevádzkuje Red Hat, spoločnosť nezverejnila.

## Čoho sa to netýka

Balík `ansible` na PyPI vyšiel naposledy 1. decembra, teda pred ohláseným útokom, a `ansible-core` sa z Galaxy nezostavuje, píše StepSecurity. Vydania Ansible 15.2.0 a community.general 14.2.0 čakajú na návrat registra.

## Čo to znamená pre vašu firmu

Ansible možno používate bez toho, aby ste o tom vedeli, pretože hostingové firmy a externí správcovia ním spravujú servery zákazníkov. Položte im dve otázky: či od 7. decembra niečo stiahli z Galaxy a ako to overili. Dobrá odpoveď pomenuje kolekcie aj spôsob porovnania.

Ak pre výpadok Galaxy stoja vaše vlastné nasadenia, použite kópie, ktoré už máte, no najprv ich skontrolujte. Do budúcnosti si schválené verzie ukladajte vo vlastnom repozitári, aby sa výpadok alebo prienik inde nedostal priamo k vašim serverom.

Zdroje: [Fórum Ansible](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041), [Lava](https://lava.security/blog/ansible-galaxy-compromise), [StepSecurity](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure)
