---
title: "AI koprocesor Qualcommu pre telefóny sa vo vlastnej simulácii prehrieva"
description: "CPN3050 spája AI hardvér s DRAM v jednom puzdre, no telefón dosiahol limit teploty povrchu za menej než 90 sekúnd."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Kremíkový wafer s dúhovými odleskami"
coverCredit: "Foto: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-správy, hardvér, čipy, mobil]
date: 2026-12-05 21:15
---

Qualcomm pracuje na AI koprocesore pre telefóny s vlastnou rýchlou pamäťou, uvádzajú dokumenty, ktoré videl Notebookcheck. Čip CPN3050 s kódovým názvom Firewheel ešte nebol oznámený. Giang Bùi z Notebookcheck o ňom písal 5. decembra 2026 na základe informácií od anonymného zdroja a z rovnakých materiálov vyplýva, že čip v simulácii samotného Qualcommu rýchlo narazí na tepelný limit.

## Samostatný čip pre jazykové modely

CPN3050 spája AI hardvér Hexagon od Qualcommu s vlastnou DRAM v jednom puzdre. Cieľom je spúšťať veľké jazykové modely bez toho, aby súperili so zvyškom telefónu o priepustnosť hlavnej pamäte. Qualcomm v dokumentoch hovorí o vnútornej priepustnosti na úrovni HBM, teda pamätí s vysokou priepustnosťou z akcelerátorov dátových centier. Konkrétne číslo neuvádza. Podľa Notebookchecku to zvyčajne znamená niekoľko sto gigabajtov za sekundu, oveľa viac ako 84,8 GB/s, ktoré Snapdragon 8 Elite Extreme Gen 6 dosahuje s LPDDR5X.

Napájacie vetvy pamäte nezodpovedajú LPDDR5X, čo naznačuje vlastnú DRAM. Rozloženie pinov v puzdre s rozmermi 10,6 × 8,8 × 1,0 mm naznačuje, že pamäť je naskladaná na logickom čipe, ide však o výklad Notebookchecku. Vnútri je Hexagon DSP, vektorové rozšírenia, tenzorový akcelerátor, tri radiče pamäte a malý CPU klaster na báze Arm.

Koprocesor sa s hlavným Snapdragonom spája cez PCIe Gen 4 s najviac štyrmi linkami. Referenčné návrhy používajú jednu linku, približne 2 GB/s v každom smere, takže model musí byť v pamäti koprocesora.

## Tepelný problém

Čip je navrhnutý na trvalých 8 wattov s vlastným napájacím čipom PMCP3050. V simulácii Qualcommu na referenčnom telefóne SM8975 pri stálych 8 W povrch dosiahne teplotný limit a škrtenie začne po 86 sekundách. Pri realistickejšej záťaži jazykového modelu, 8 W pri spracovaní zadania a 3,6 W pri generovaní textu, sa škrtenie začne po 227 sekundách.

Ide o predpovede pred výrobou kremíka a finálne čipy sa môžu správať inak. Aj tak ukazujú limit, ktorému čelí každý telefón: tenké zariadenie bez ventilátora dokáže odviesť len obmedzené množstvo tepla, nech je kremík akokoľvek rýchly.

## Čo príde ďalej

Žiadne telefóny neboli menované. Notebookcheck očakáva oznámenie začiatkom roka 2027. Ak čip vyjde, výrobcovia budú musieť zvážiť, či rýchlejšia AI priamo v zariadení stojí za druhý čip, pamäť navyše a teplo, ktoré s nimi prichádza.

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Exclusive-Qualcomm-s-Firewheel-AI-coprocessor-brings-its-own-HBM-class-memory-to-phones.1469164.0.html), 5. decembra 2026
