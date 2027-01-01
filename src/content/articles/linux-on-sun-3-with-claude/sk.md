---
title: "Linux sa v emulácii opäť spúšťa na staniciach Sun-3 z 80. rokov, pomohol Claude"
description: "Vývojár Daniel Palmer opravil s pomocou AI modelu Claude podporu staníc Sun-3 v Linuxe. Výsledok zatiaľ beží v emulátore QEMU, test na skutočnom stroji chýba."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Zbierka 8-bitových domácich počítačov z 80. rokov"
coverCredit: "Foto: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-správy, linux, open-source]
date: 2027-01-01 07:30
image: /articles/linux-on-sun-3-with-claude/share-sk.jpg
---

Podpora pracovných staníc Sun-3, ktoré firma Sun Microsystems predstavila v roku 1985, v Linuxe po rokoch zanedbania opäť funguje. Daniel Palmer poslal opravy do e-mailovej konferencie jadra Linuxu a uvádza, že s prácou pomáhal AI model Claude. Informoval o tom 31. decembra 2026 portál Phoronix.

Dôležité je jedno obmedzenie. Výsledok bol ukázaný v emulátore QEMU a Phoronix nespomína žiadny test na fyzickom Sun-3.

## Čo opravy robia

Dve opravy odstraňujú to, čo vývojári volajú bit rot. Kód, ktorý nikto nespúšťa, postupne prestane fungovať, pretože sa zvyšok jadra okolo neho mení. Palmer opisuje cieľ skromne: po opravách by mal stroj dokázať vypísať niečo cez sériový port.

To je prvý znak života pri oživovaní systému. Ďalšie opravy idú ďalej. Sprevádzkujú skutočný ovládač sériového portu a stroj naštartuje až do malého používateľského prostredia postaveného na knižnici nolibc. Ide o minimálnu náhradu štandardnej knižnice jazyka C, ktorá je súčasťou zdrojového kódu jadra a slúži na testovanie.

Grafické prostredie súčasťou práce nie je. Správa ani netvrdí, že by opravy už boli prijaté do hlavného jadra.

## Ako sa použila AI

Oprava Sun-3 vznikla v rámci väčšej práce. Palmer chce, aby stroje podporované kódom m68k v jadre boli dostupné aj v emulácii. Linux by sa na nich potom dal testovať bez pôvodného hardvéru. Označenie m68k patrí rodine procesorov Motorola 68000, ktorú používali aj počítače Amiga, Atari ST a prvé modely Macintosh.

Claude podľa Palmera dostal zdrojové kódy QEMU a jadra a úlohu emulovať podporované stroje m68k. Model vraj vytvoril aj emulátory vreckových počítačov Palm Pilot.

Takáto úloha sa pre AI model hodí z praktického dôvodu. Kód jadra opisuje, aké správanie od hardvéru očakáva, a emulátor rýchlo ukáže, či zmena funguje. Rovnaký postup má aj slabé miesto. Ak emulátor vznikne podľa predstavy jadra o hardvéri, obe časti môžu obsahovať tú istú chybu a odhalil by ju iba skutočný stroj.

## Prečo je podpora starého hardvéru krehká

Sun-3 používal procesor Motorola 68020. Sun neskôr prešiel na vlastné procesory SPARC, takže v čase vzniku Linuxu v roku 1991 bol Sun-3 už starou konštrukciou. Funkčných kusov je málo a nové jadro na nich spúšťa ešte menej ľudí.

Správcovia jadra pravidelne zvažujú odstránenie kódu pre platformy bez používateľov a testerov. Emulátor túto úvahu mení, pretože automatické testy potom môžu bežať na každej novej verzii jadra.

## Čo to znamená pre vás

Ak vlastníte Sun-3, berte túto prácu ako rozpracovaný vývoj. Ďalším užitočným krokom je kontrola zo strany správcov m68k a skúška na fyzickom stroji.

Vývojárom sa poučenie hodí pri každom starom kóde. Skôr než opravu zveríte AI nástroju, pripravte prostredie, v ktorom sa program dá automaticky spustiť a skontrolovať. Výsledok potom overte aj na skutočnom cieľovom systéme.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-Sun-3-LLM-Resurrection)
