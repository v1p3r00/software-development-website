---
title: "Intel Slim Bootloader 26.12 pridáva Panther Lake a Wildcat Lake, projekt prechádza na vydania dvakrát ročne"
description: "Slim Bootloader 26.12 prináša podporu dosiek Panther Lake a Wildcat Lake, zostavy cez Clang a bezpečnostné sprísnenia, deň po prvom vydaní 26.06."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Detail základnej dosky počítača"
coverCredit: "Foto: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-správy, open source, intel, firmvér]
date: 2026-12-19 07:00
image: /articles/slim-bootloader-26-12/share-sk.jpg
---

Intel vydáva Slim Bootloader 26.12, novú verziu svojho open source zavádzacieho firmvéru, ktorá pridáva podporu procesorov Panther Lake a Wildcat Lake predávaných ako Core Ultra Series 3. Vydanie bolo na GitHube označené 18. decembra 2026, len niekoľko hodín po verzii 26.06 zo 17. decembra. Obe vydania znamenajú zmenu v spôsobe distribúcie: Slim Bootloader prechádza na polročný harmonogram s verziami v júni a v decembri. O oboch vydaniach informuje Phoronix.

## Čo je Slim Bootloader

Intel založil Slim Bootloader v roku 2018 ako ľahký firmvér zameraný na bezpečnosť a rýchle spustenie systému. Vyvíja sa najmä pre výrobcov priemyselného a vstavaného hardvéru a tradične sa používa na malých počítačoch a vstavaných doskách, nie na spotrebiteľských notebookoch a desktopoch.

Doteraz projekt číslované vydania nezverejňoval. Vývojári pracovali s hlavnou vetvou kódu a funkčnými vetvami. Intel teraz plánuje dve označené vydania ročne, aby mala podpora nových platforiem a ďalšie aktualizácie predvídateľný rytmus. Verzia 26.06 mala vyjsť v júni 2026, no posunula sa na december, preto prišli dve vydania v priebehu jedného dňa. Podľa Phoronixu si projekt práve buduje novú infraštruktúru pre vydania.

## Verzia 26.06

Prvé označené vydanie pridáva podporu procesorov Xeon Granite Rapids D, Bartlett Lake S s 12 výkonnými jadrami a základnej dosky AAEON TWL. Aktualizuje knižnicu ACPI, vylepšuje aktualizácie firmvéru, obnovuje payloady a prináša SBL GUI Builder, grafický nástroj na skladanie zostáv Slim Bootloadera.

## Verzia 26.12

Hlavnou novinkou verzie 26.12 sú balíky pre dosky s Panther Lake a Wildcat Lake, výhradne pre 64-bitové x86. Podľa Phoronixu si podpora nových čipov vyžiadala zmeny v FSP, aktualizácie ACPI a ďalšiu prácu. Poznámky k vydaniu uvádzajú pre tieto platformy aj natívne nastavovacie menu, ktoré je predvolene vypnuté a zapína sa voľbou pri zostavení.

Ďalšie zmeny:

- Podpora nástrojov LLVM a Clang na zostavenie firmvéru a podpora zostáv s AddressSanitizerom na hľadanie chýb v pamäti.
- Úplné údaje o výkone zavádzania v tabuľke FPDT.
- Podpora PCI pre systémy s viacerými host bridge a druhý sériový ladiaci port.
- Lepšia práca s payloadmi FIT vrátane 32-bitových a synchronizácia balíkov EDK II s verziou edk2-stable202608.
- Nástroj na zmenu podpisových kľúčov bez opätovného zostavenia firmvéru a nové karty FwUpdate a CfgData v grafickom nástroji.

Veľkú časť zoznamu zmien tvorí bezpečnosť. Meraný štart (measured boot) teraz zaznamenáva tabuľky SMBIOS do PCR1 a zavádzač sa zastaví, ak niektorý krok meraného štartu zlyhá. Funkcie odolnosti prešli reorganizáciou a pribudla obnova poškodeného firmvéru CSME a IOE. Sprísnenia sa týkajú SMM a prebúdzania z S3, secure boot a kryptografického kódu a pribudli opravy kontroly vstupov v zavádzačoch, súborových systémoch, úložiskách a spracovaní ACPI.

Menia sa aj niektoré predvolené nastavenia. Na doskách Alder Lake a Raptor Lake už USB nie je prvou možnosťou zavádzania. Vynútená aktualizácia BIOSu je predvolene vypnutá, zápis za Stage 2 v celej oblasti flash pamäte je blokovaný a podpora ladiaceho nástroja UDK bola odstránená.

## Čo bude ďalej

Ak nový harmonogram vydrží, ďalšie vydanie príde v júni 2027. Zostavy sú dostupné v sekcii vydaní projektu na GitHube.

## Čo to znamená pre vašu firmu

Pre výrobcov priemyselných počítačov, edge zariadení a vstavaných systémov s čipmi Intel uľahčujú číslované vydania nasadenie Slim Bootloadera. Tímy môžu certifikovať konkrétnu verziu, sledovať zmeny a plánovať aktualizácie podľa známeho kalendára namiesto sledovania neustále sa meniacej vetvy. Bezpečnostné zmeny vo verzii 26.12, najmä prísnejší meraný štart a ochranu zápisu do flash pamäte, sa oplatí preskúmať pred ďalším cyklom firmvéru produktov, pretože niektoré menia predvolené správanie.

Zdroj: [Phoronix](https://www.phoronix.com/news/Slim-Bootloader-26.12), [Phoronix](https://www.phoronix.com/news/Slim-Bootloader-26.06), [Slim Bootloader na GitHube](https://github.com/slimbootloader/slimbootloader/releases/tag/SBL_26.12)
