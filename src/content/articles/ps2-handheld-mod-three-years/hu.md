---
title: "Saját alaplapra épített kézi PS2-t egy modder, három évig dolgozott rajta"
description: "A tschicki néven ismert modder hat eredeti PS2-chipet ültetett át saját tervezésű alaplapra, és 1000 órán át tesztelte a 3D-nyomtatott kézikonzolt."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasszikus 16 bites játékkonzol vezérlővel"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-hírek, modding, hardver, retro-gaming]
date: 2026-12-08 07:03
---

Elkészült egy kézi PlayStation 2, amely eredeti Sony-chipeken fut, de az alaplapját egy hobbista tervezte. A GamesRadar+ december 7-én számolt be a tschicki néven ismert modder projektjéről, amely mögött a lap szerint nagyjából három év mérnöki munka és „több ezer óra valós tesztelés” áll.

Az építő, akit a cikk csak Patrickként nevez meg, egy mondatban foglalja össze a lényeget: „This is a PlayStation 2 portable designed from scratch”, vagyis ez egy alapjaitól megtervezett hordozható PlayStation 2.

## Előzmények

A hordozható PS2 régóta visszatérő kihívás a konzolmoddereknél. A ma kapható kézikonzolok többsége szoftveres emulációval futtatja a PS2-játékokat ARM vagy x86 processzoron. Ez a projekt az ellenkező utat választotta: egy valódi konzol chipjeit használja, így a játékok ugyanazon a hardveren futnak, amelyre annak idején írták őket.

A Tom's Hardware, amely 2026 májusában egy korábbi állapotról írt, úgy tudja, hogy a munka 2022-ben kezdődött. A tervek nyilvánosak a GitHubon: a 3D-nyomtatáshoz szükséges STL-fájlok, a nyomtatott áramkörök kapcsolási rajzai, az FPGA-kód, a firmware és az alkatrészlista is.

A GamesRadar+ szerint a visszafejtett alaplap valószínűleg az első olyan PS2-alaplap, amelyet nem a Sony gyártott.

## Hogyan épül fel

Hat chip származik egy eredeti PS2-ből, köztük az Emotion Engine processzor. A Tom's Hardware felsorolása szerint ezek az Emotion Engine, a Graphics Synthesizer grafikus chip, a BIOS, két RAM-chip, az I/O processzor és a hangprocesszor, a késői slim modellekből (SCPH-7900x vagy SCPH-9000x). A chipek átültetéséhez Patrick házi készítésű reflow kemencét épített.

A házat előbb agyagból mintázta meg, majd 3D-nyomtatással készítette el. A GamesRadar+ szerint a legnehezebb rész egy saját FPGA-alapú videoprocesszor volt, amely a Graphics Synthesizer képét egy ötcolos IPS kijelzőre viszi. A Tom's Hardware szerint a panel 480x800 pixeles, 60 Hz-es.

Más alkatrészek újabb konzolokból jönnek:

- a gombok egy PlayStation Vitából
- a hangszórók egy Nintendo Switch OLED-ből
- a hűtőventilátor egy Switch Lite-ból (a Tom's Hardware szerint)

A vezérlést egy Raspberry Pi Picóra épülő DualShock 2-emulátor kezeli. A Tom's Hardware két 5000 mAh-s akkumulátorról írt a markolatokban, ezekkel akár 4,5 óra játékidő is elérhető, a töltés pedig USB-C-n, USB Power Delivery támogatással történik.

Szoftveres oldalon a gép a PS2BBL nevű homebrew bootloaderre épülő felületre indul, saját képernyőmenüvel a fényerőhöz, a hangerőhöz és a grafikai beállításokhoz. PS1- és PS2-játékokat is futtat SD-kártyáról, a mentéseket pedig a nyílt forráskódú SD2PSX memóriakártya-emulátor kezeli. Egy kivehető Wi-Fi-adapterrel online is használható: Patrick az EverQuestet játszotta rajta.

## Ingázás közben tesztelte

A több ezer órás tesztelés valós használatból jön. Patrick becslése szerint 50-60 játékkal játszott a gépen, összesen mintegy 1000 órában, és az elmúlt évben több mint 40 000 kilométert utazott vele munkába járás közben.

A fejlesztés nem állt le. A GamesRadar+ szerint a következő változatokban egyes eredeti chipeket FPGA-s megoldás válthat ki, a 16:9-es kijelző helyére pedig 4:3-as kerülhet, ami jobban illik a legtöbb PS2-játékhoz.

A projekt szélesebb közönséghez Tito Perez videója révén jutott el, amely a Macho Nacho Productions YouTube-csatornán jelent meg „Custom PS2 Motherboard, NO EMULATION | PS2 Portable Pro” címmel.

## Figyelmeztetés a követőknek

Bár mindent közzétett, Patrick nem biztat senkit az utánépítésre. „I would highly recommend not to build one, even if you know what you are getting yourself into”, mondta, azaz erősen javasolja, hogy senki ne építsen ilyet, még az sem, aki tudja, mire vállalkozik. A Tom's Hardware is úgy írt, hogy a projekt csak profi forrasztási és programozási tudással vágható bele.

## Mit jelent ez neked

A legtöbb játékos számára a hordozható PS2-játék olcsóbb útja továbbra is egy emulációs kézikonzol vagy a PC. A projekt értéke máshol van: olyan mélységben dokumentálja a PS2 hardverét, ahogy a Sony sosem tette nyilvánosan, a nyílt tervek pedig referenciát adnak más moddereknek. Akinek van egy hibás slim PS2-je, annak most van egy kipróbált, publikus útja ahhoz, hogy a chipjeiből kézikonzolt építsen, ha vállalja a forrasztás kockázatát és a szerző saját figyelmeztetését.

Forrás: [GamesRadar+](https://www.gamesradar.com/hardware/modder-builds-the-worlds-greatest-ps2-handheld-after-3-years-of-engineering-and-thousands-of-hours-of-testing-i-would-highly-recommend-not-to-build-one/), [Tom's Hardware](https://www.tomshardware.com/video-games/handheld-gaming/enthusiast-crams-reversed-engineered-ps2-into-a-handheld-designs-custom-motherboard-bespoke-playstation-2-portable-pairs-modern-features-with-original-silicon), [GitHub: tschicki/PS2-Portable](https://github.com/tschicki/PS2-Portable)
