---
title: "Modder postavil vreckové PS2 na vlastnej základnej doske, pracoval na ňom tri roky"
description: "Modder s prezývkou tschicki presadil šesť originálnych čipov z PS2 na vlastnú dosku, postavil okolo nich 3D tlačenú konzolu a testoval ju 1000 hodín."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasická 16-bitová herná konzola s ovládačom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-správy, modding, hardvér, retro-gaming]
date: 2026-12-08 07:03
---

Hobbista známy pod prezývkou tschicki dokončil vreckovú konzolu PlayStation 2, ktorá beží na originálnych čipoch od Sony, no na základnej doske vlastnej konštrukcie. Web GamesRadar+ o projekte informoval 7. decembra 2026 a napísal, že za ním stoja približne tri roky inžinierskej práce a „tisíce hodín testovania v reálnom používaní“.

Autor, ktorého článok uvádza len ako Patricka, to zhrnul jednou vetou: „This is a PlayStation 2 portable designed from scratch“, teda ide o prenosné PlayStation 2 navrhnuté od nuly.

## Súvislosti

Prenosné PS2 je v komunite modderov dlhodobou výzvou. Väčšina dnešných handheldov spúšťa hry z PS2 cez softvérovú emuláciu na procesoroch ARM alebo x86. Tento projekt ide opačnou cestou. Používa čipy zo skutočnej konzoly, takže hry bežia na rovnakom hardvéri, pre ktorý vznikli.

Podľa webu Tom's Hardware, ktorý o skoršej fáze projektu písal v máji 2026, sa práce začali v roku 2022. Podklady sú zverejnené na GitHube vrátane STL súborov pre 3D tlač, schém plošných spojov, kódu pre FPGA, firmvéru a zoznamu súčiastok.

GamesRadar+ uvádza, že spätne navrhnutá základná doska je pravdepodobne prvou doskou pre PS2, ktorú nevyrobilo Sony.

## Ako je postavená

Šesť čipov pochádza z originálneho PS2 vrátane procesora Emotion Engine. Tom's Hardware ich vymenúva: Emotion Engine, grafický čip Graphics Synthesizer, čip s BIOS-om, dva čipy RAM, I/O procesor a zvukový procesor, a to z neskorších modelov slim (SCPH-7900x alebo SCPH-9000x). Na presun čipov si Patrick postavil podomácky vyrobenú pretavovaciu (reflow) pec.

Kryt najprv vymodeloval z hliny a potom ho vytlačil na 3D tlačiarni. Najťažšou časťou bol podľa GamesRadar+ vlastný videoprocesor na báze FPGA, ktorý preberá obraz z Graphics Synthesizera a posiela ho na päťpalcový IPS displej. Podľa Tom's Hardware má panel rozlíšenie 480x800 pixelov a obnovovaciu frekvenciu 60 Hz.

Ďalšie diely pochádzajú z novších konzol:

- tlačidlá z PlayStation Vita
- reproduktory z Nintendo Switch OLED
- ventilátor zo Switch Lite vo vlastnom chladiči (podľa Tom's Hardware)

Ovládanie zabezpečuje emulátor ovládača DualShock 2 postavený na Raspberry Pi Pico. Tom's Hardware písal o dvoch batériách s kapacitou 5000 mAh v rukovätiach, ktoré vydržia až 4,5 hodiny hrania, a o nabíjaní cez USB-C s podporou USB Power Delivery.

Po zapnutí sa zariadenie spustí do rozhrania založeného na homebrew bootloaderi PS2BBL s vlastným menu na nastavenie jasu, hlasitosti a grafiky. Prehrá hry pre PS1 aj PS2 z SD karty a uložené pozície spravuje open-source emulátor pamäťovej karty SD2PSX. Vďaka vyberateľnému Wi-Fi adaptéru sa dá pripojiť aj online, Patrick na ňom hral EverQuest.

## Testovanie pri dochádzaní

Tisíce hodín testovania pochádzajú z bežného používania. Patrick odhaduje, že na zariadení hral 50 až 60 hier spolu asi 1000 hodín a za posledný rok s ním pri dochádzaní do práce precestoval viac ako 40 000 kilometrov.

Vývoj pokračuje. Podľa GamesRadar+ by v budúcich verziách mohli niektoré originálne čipy nahradiť obvody FPGA a displej s pomerom strán 16:9 by mohol vystriedať panel 4:3, ktorý lepšie zodpovedá väčšine hier pre PS2.

K širšiemu publiku sa projekt dostal aj vďaka videu Tita Pereza z youtubového kanála Macho Nacho Productions s názvom „Custom PS2 Motherboard, NO EMULATION | PS2 Portable Pro“.

## Varovanie pre napodobňovateľov

Hoci Patrick zverejnil všetko, ostatných k stavbe nenabáda. „I would highly recommend not to build one, even if you know what you are getting yourself into,“ uviedol, čiže dôrazne odporúča takú konzolu nestavať, ani ak človek vie, do čoho ide. Aj Tom's Hardware zariadenie označil za projekt len pre ľudí s expertnými zručnosťami v spájkovaní a programovaní.

## Čo to znamená pre vás

Pre väčšinu hráčov zostávajú lacnejšou cestou k prenosnému PS2 emulačné handheldy alebo počítač. Hodnota projektu je inde. Dokumentuje hardvér PS2 spôsobom, aký Sony nikdy verejne neponúklo, a otvorené podklady dávajú ostatným modderom referenčný návrh. Kto má doma pokazené PS2 slim, má teraz k dispozícii zverejnený a otestovaný postup, ako z jeho čipov postaviť vreckovú konzolu, ak je ochotný podstúpiť riziko spájkovania a vziať do úvahy autorovo varovanie.

Zdroj: [GamesRadar+](https://www.gamesradar.com/hardware/modder-builds-the-worlds-greatest-ps2-handheld-after-3-years-of-engineering-and-thousands-of-hours-of-testing-i-would-highly-recommend-not-to-build-one/), [Tom's Hardware](https://www.tomshardware.com/video-games/handheld-gaming/enthusiast-crams-reversed-engineered-ps2-into-a-handheld-designs-custom-motherboard-bespoke-playstation-2-portable-pairs-modern-features-with-original-silicon), [GitHub: tschicki/PS2-Portable](https://github.com/tschicki/PS2-Portable)
