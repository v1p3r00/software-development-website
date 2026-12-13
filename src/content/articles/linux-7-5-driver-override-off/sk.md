---
title: "Linux 7.5 predvolene vypne vynútené priradenie ovládačov, aby ubudlo zbytočných hlásení chýb"
description: "Zmena pripravená pre Linux 7.5 vypína driver_override pre väčšinu ovládačov a pridáva nový taint príznak proti záplave nepodstatných hlásení chýb."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Detail základnej dosky počítača"
coverCredit: "Foto: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-správy, linux, jadro]
date: 2026-12-13 07:10
image: /articles/linux-7-5-driver-override-off/share-sk.jpg
---

Jadro Linuxu má vo verzii 7.5 predvolene vypnúť vynútené priradenie ovládačov (driver override). Ako v stredu informoval web Phoronix, zmena je už začlenená vo vetve driver-core-next pred otvorením okna pre zlučovanie zmien do verzie 7.5. Ak sa na poslednú chvíľu neobjavia námietky, koncom mesiaca by mala byť schválená pre toto vydanie. Cieľom je obmedziť šum v hláseniach chýb, ktorý spôsobujú nepodporované kombinácie zariadení a ovládačov, vrátane hlásení z testovania pomocou umelej inteligencie a veľkých jazykových modelov.

## Na čo slúži driver override

Mechanizmus driver_override umožňuje z používateľského priestoru prinútiť zariadenie, aby sa naviazalo na jeden konkrétny ovládač. Obchádza sa tak bežné párovanie podľa identifikátorov PCI, záznamov v strome zariadení alebo iných identifikátorov. V niektorých prípadoch je to užitočný nástroj. Bežným príkladom je priradenie zariadenia PCI ovládaču VFIO, aby sa dalo odovzdať virtuálnemu stroju.

Problém je, že ten istý mechanizmus dovoľuje naviazať ovládač aj na hardvér, pre ktorý nikdy nebol napísaný. Podľa Phoronixu to pri mnohých ovládačoch môže spôsobiť pády jadra (oops) vyvolané používateľom root. Ide o skutočné pády, no na bežne nastavenom systéme k nim nedochádza. Keď ich automatizované nástroje vrátane fuzzingu a testovania s pomocou AI hlásia ako chyby, správcovia musia riešiť problémy, s ktorými sa bežní používatelia nikdy nestretnú.

## Čo sa mení v Linuxe 7.5

Podľa nových pravidiel je vynútené priradenie predvolene vypnuté, pokiaľ nie je nastavený parameter allow_driver_override alebo pokiaľ zariadenie nepoužíva ovládač, pri ktorom je to bežná súčasť fungovania. Tieto ovládače budú naďalej fungovať bez označenia jadra:

- VFIO
- ovládače PCI stub
- s390 CIO
- SPI
- remoteproc
- UIO
- i.MX SCU
- Slimbus
- Samsung i2s

Kto to potrebuje, môže doterajšie správanie obnoviť parametrom jadra.

Zmena zároveň pridáva nový taint príznak jadra. Ak sa vynútené priradenie ovládača použilo, jadro si to zaznamená, takže vývojári v hlásení chyby hneď uvidia, že systém bežal s takýmto nastavením. Phoronix pripomína, že ide o pokračovanie staršieho podobného pokusu označovať vynútené priradenia ovládačov taint príznakom.

## Čo to znamená pre vašu firmu

Väčšina firiem zmenu nepostrehne, pretože bežné systémy vynútené priradenie ovládačov nepoužívajú. Pre tímy, ktoré ho používajú, je však dôležitá.

- Ak cez VFIO odovzdávate zariadenia PCI virtuálnym strojom, nič by sa nemalo zmeniť, pretože VFIO je medzi výnimkami.
- Ak vaše skripty alebo nástroje na prípravu serverov používajú driver_override na priradenie iných ovládačov, pred aktualizáciou ich otestujte na Linuxe 7.5 a pripravte sa na nastavenie parametra, ktorý funkciu znovu zapne.
- Ak hlásite chyby jadra, počítajte s tým, že vývojári skontrolujú nový taint príznak, preto vynútené priradenia v hlásení uveďte.
- Ak prevádzkujete automatizované alebo AI testovanie jadra, výsledky závislé od driver override pred odoslaním vývojárom odfiltrujte.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-Disable-Driver-Override)
