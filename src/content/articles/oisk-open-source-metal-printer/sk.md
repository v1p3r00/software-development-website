---
title: "OISK zverejňuje otvorenú 3D tlačiareň na kov, ktorá pracuje s oceľovým práškom"
description: "Nemecký prototyp vytlačil diódovým laserom s výkonom 60 W loďku z nehrdzavejúcej ocele asi za šesť hodín. Prvý diel má aj verzia s 200 W."
cover: "/images/library/lib-3dp-printer-3/cover.webp"
coverAlt: "3D tlačiareň vo fablabe"
coverCredit: "Foto: Adoscam / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Imprimante_3D.jpg"
tags: [it-správy, 3d-printing, open-source, tlač-kovu]
date: 2026-12-29 07:07
image: /articles/oisk-open-source-metal-printer/share-sk.jpg
---

OISK Metal 3D Printer je tlačiareň na kov, ktorej podklady si môže ktokoľvek zadarmo stiahnuť a podľa nich stroj postaviť. Hackaday ju predstavuje 28. decembra 2026. Prototyp taví laserom prášok z nehrdzavejúcej ocele a približne za šesť hodín už vytlačil celý skúšobný diel so 463 vrstvami.

## Kto za ňou stojí

OISK je skratka z Open Industrial Starter Kit. Stroj navrhla a postavila firma InMachines Ingrassia pre výskumný projekt vo Fab City Hamburg. Cieľom je podľa stránky projektu sprístupniť tlač kovu aj mimo uzavretého a drahého trhu s priemyselnými strojmi.

## Ako funguje

Metóda sa volá laserové tavenie v práškovom lôžku. Čepeľ rozotrie tenkú vrstvu kovového prášku, laser v nej roztaví tvar danej vrstvy, plošina klesne a postup sa opakuje.

Kyslík by horúcemu kovu škodil, preto sa uzavretá komora plní dusíkom. Podľa projektu po prepláchnutí hladina kyslíka zvyčajne klesne pod 0,5 %.

Stroj môže používať dva zdroje svetla:

- **Modrý diódový laser 60 W:** pohybuje sa na ráme nad práškom. Toto je odskúšaná verzia.
- **Vláknový laser 200 W:** lúč smerujú zrkadlá. V decembri 2026 touto verziou vznikol prvý diel, skúšobná kocka.

Odskúšaným materiálom je nehrdzavejúca oceľ 316L a vrstvy majú hrúbku 0,075 mm. Hackaday uvádza, že hotovým dielom je Benchy, malá loďka, na ktorej si majitelia 3D tlačiarní často overujú svoje stroje.

## Čo je k dispozícii

V repozitári sú modely CAD, podklady k doske plošných spojov, predbežný zoznam súčiastok, nastavenia a interaktívny návod na montáž. Hardvérové súbory majú licenciu CERN-OHL-W, návod a obrázky CC BY-SA 4.0.

Všetko však nie je hotové. Zdrojový kód časti firmvéru sa ešte pripravuje, schémy zapojenia sú návrhy a program na prípravu tlače sa stroju len prispôsobuje.

## Obmedzenia

Projekt označuje svoje nastavenia za výskum na prototype a upozorňuje, že nejde o kvalifikovaný výrobný proces. Diódová verzia funguje dobre len v úzkom rozsahu. Niektoré staršie skúšobné diely sa pri stálej vysokej energii po niekoľkých milimetroch výšky rozvrstvili. Nastavenia pre vláknový laser treba ešte vyvinúť.

Nepoužívajte takéto diely tam, kde by ich zlyhanie mohlo niekoho zraniť. Celkovú cenu stroja sme na použitých stránkach nenašli.

## Najprv bezpečnosť

Jemný kovový prášok je nebezpečné vdychovať a môže sa vznietiť. Laser dokáže človeka v okamihu oslepiť a unikajúci dusík môže z malej miestnosti bez zápachu vytlačiť kyslík. Prototyp preto stojí v samostatnom stane s filtrom vzduchu.

Aj Hackaday upozorňuje, že tlač kovu si žiada oveľa viac opatrení než bežná tlač z plastu alebo živice. Do domácej garáže nepatrí.

## Čo to znamená pre vás

Pre univerzity, FabLaby a malé strojárske firmy sú otvorené súbory príležitosťou preskúmať každú časť tlačiarne a skúšať vlastné nastavenia. Ak potrebujete len niekoľko kovových dielov, rýchlejšie a bezpečnejšie ich získate od tlačovej služby.

Tím plánuje úplnú sériu testov s vláknovým laserom a kompletnú dokumentáciu. Termín nie je zverejnený.

Zdroje: [Hackaday](https://hackaday.com/2026/12/28/open-source-laser-powder-bed-fusion-machine/), [OISK na GitHube](https://github.com/Open-Industrial-Starter-Kit/metal-3d-printer)
