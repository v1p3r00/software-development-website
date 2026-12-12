---
title: "Linux 7.5 pridáva prvé device tree pre MacBooky s Apple M5 a Macy s M4 Pro a M4 Max"
description: "Aktualizácie device tree pre Apple Silicon v Linuxe 7.5 prinášajú minimálnu podporu pre MacBook Air a Pro s M5 a Macy s M4 Pro a Max. Grafika zatiaľ chýba."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, apple, apple-silicon]
date: 2026-12-12 07:08
image: /articles/linux-7-5-apple-m4-m5-support/share-sk.jpg
---

Ďalšia verzia jadra Linux dokáže naštartovať, aspoň do textovej konzoly, na najnovších notebookoch Apple s čipom M5. Aktualizácie device tree (DT) pre Apple Silicon boli vo štvrtok 10. decembra odoslané do SoC stromu jadra pred začiatkom okna na začleňovanie zmien pre Linux 7.5, informuje Phoronix. Pull request pridáva prvé device tree pre stroje s M4 Pro a M4 Max a pre základné modely MacBook Air a MacBook Pro s M5. Okno na začleňovanie sa má otvoriť okolo sviatkov.

Device tree sú dátové súbory, ktoré jadru hovoria, aký hardvér počítač má a kde ho nájde. Na systémoch Arm, ako sú Macy s Apple Silicon, je správny device tree základnou podmienkou, bez ktorej nemá práca na ovládačoch zmysel.

## Ktoré Macy sú pokryté

Doplnky pre M4 Pro a M4 Max nadväzujú na prvé device tree pre M4, ktoré prišli v Linuxe 7.4. S Linuxom 7.5 dostanú device tree tieto stroje:

- MacBook Pro 14 a 16 palcov s M4 Pro a M4 Max (2024)
- Mac mini s M4 Pro (2024)
- Mac Studio s M4 Max (2025)
- MacBook Pro 14 palcov s M5 (2026), označenie apple,j704
- MacBook Air 13 palcov s M5 (2026), apple,j813
- MacBook Air 15 palcov s M5 (2026), apple,j815

## Čo funguje a čo nie

Podpora je minimálna. Device tree pre M5 opisujú len jadrá CPU, radič prerušení, watchdog, sériový port, radiče pinov, I2C a framebuffer. Podľa pull requestu, ktorý zhrnul Phoronix, bol MacBook Pro s M5 (j704) otestovaný s firmvérom iBoot z macOS 26.6 a najnovšou verziou m1n1, zavádzača, ktorý používa komunita okolo Linuxu na Apple Silicon. Jadro naštartuje do konzoly, ale akcelerovaná grafika chýba a väčšina hardvéru notebookov zatiaľ nie je použiteľná.

To zodpovedá tomu, čo vývojári uviedli pri prvom zaradení práce na M5. Phoronix v novembri napísal, že device tree pre M5 pripravuje Yureka Lilian a Sven Peter ich zaradil do vetvy apple-soc/dt-7.5. „Táto séria pokrýva len minimálnu časť hardvéru, čo je užitočné ako základ pre ďalší vývoj“ (This series covers only a minimal amount of hardware, which is useful as a basis for future developments), uvádza Lilian v sérii záplat. Phoronix vtedy poznamenal, že podpora GPU pre novšie čipy radu M zostáva najväčšou prekážkou.

## Ďalšie zmeny pre Apple v rovnakom balíku

Pull request s Apple DT pre Linux 7.5 vylepšuje aj staršie čipy:

- M3: uzly a väzby pre NVMe, PCIe a škálovanie frekvencie CPU, plus uzly SMC, SPMI a PMIC pre základný M3. Podpora SMC stačí na hardvérové senzory a reštart.
- A18 Pro, čip triedy iPhone použitý v MacBooku Neo: uzly pre ovládanie pinov a I2C.
- M1 a M2: uzly radiča resetu pre USB4 a Thunderbolt.
- Rôzne opravy.

## Stabilné tempo

Nové stromy pokračujú vo vzorci, keď jedna až dve generácie čipov Apple získajú základnú upstream podporu v každom vydaní jadra. M3 prišiel v Linuxe 7.2, M4 a A18 Pro v Linuxe 7.4. Upstream podpora je dôležitá, pretože distribúcie tak môžu časom bežať na týchto Macoch bez samostatného downstream jadra. Majitelia strojov s M4 a M5, ktorí chcú každodenný linuxový desktop, si však zatiaľ musia počkať. Bez akcelerácie GPU a s väčšinou hardvéru notebookov stále bez podpory je štart do konzoly užitočný hlavne pre vývojárov.

## Čo bude ďalej

Okno na začleňovanie pre Linux 7.5 sa otvorí okolo sviatkov a podľa bežného cyklu jadra nasleduje stabilné vydanie približne o dva mesiace neskôr. Všetko nad rámec základov na strojoch s M5, od vstupných zariadení cez úložisko až po GPU, ešte treba napísať a začleniť v ďalších jadrách.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Apple-DT-M4-M5), [Phoronix (séria M5)](https://phoronix.com/news/Apple-M5-For-Linux-7.5), [BornCity](https://borncity.com/news/apple-m5-linux-7-5-soll-erste-grundlegende-chip-unterstuetzung-erhalten/)
