---
title: "Claude Desktop zaberal na Macu 23,6 GB, skutočnej práce používateľa bolo len 318 MB"
description: "Väčšinu miesta berie linuxový virtuálny stroj pre funkciu Cowork. Vymazaním nesprávneho súboru prídete o údaje z relácií, preto najprv skontrolujte toto."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "Disk SSD NVMe"
coverCredit: "Foto: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-správy, software, ai]
date: 2026-12-28 07:26
image: /articles/claude-desktop-23-gb-mac/share-sk.jpg
---

Audit, ktorého autorom je Giorgio Natili, ukazuje, čo si aplikácia Claude Desktop od firmy Anthropic uložila na jednom Macu. Bolo to približne 23,6 GB údajov. Skutočná práca, teda skripty, analýzy, PDF a prezentácie, tvorila iba asi 318 MB v zhruba 1 655 súboroch. InfoQ o audite píše 27. decembra.

Najväčšou položkou je virtuálny stroj. Zaberá asi 19 GB a beží v ňom Linux, konkrétne Ubuntu 22.04. Aplikácia ho sťahuje vopred pre Cowork, režim, v ktorom Claude môže spúšťať kód a pracovať so súbormi.

## Kam sa miesto podelo

Všetko je v jednom priečinku `~/Library/Application Support/Claude`. Podľa InfoQ sú hlavné časti tieto:

- `vm_bundles`: 19 GB, virtuálny stroj
- `local-agent-mode-sessions`: 1,8 GB, údaje z relácií
- `Partitions`: 1,1 GB, údaje podobné tým v prehliadači
- `Cache`: 867 MB a `Code Cache`: 256 MB
- `claude-code`: 617 MB, súbory programu

Aplikácia je postavená na Chromiu, rovnakom základe ako prehliadač Chrome. Preto má aj priečinky vyrovnávacej pamäte.

## Pri mazaní opatrne

K virtuálnemu stroju patria dva obrazy diskov po 10 GB a správajú sa veľmi odlišne.

`rootfs.img` obsahuje systém. Ak ho vymažete, aplikácia ho vytvorí znova. Pri audite bol nový súbor dokonca väčší, asi 9,8 GB namiesto 7,4 GB, takže sa nič neušetrilo.

`sessiondata.img` obsahuje obsah vašich relácií. Jeho vymazanie natrvalo uvoľní asi 10 GB, no súbory, ktoré ste si predtým neskopírovali, sú preč. Natili odporúča najprv exportovať výsledky a nastavenia. Na čítanie obrazu disku slúžil pri audite malý program v Pythone. Výsledkom bol archív súborov a textový súhrn s veľkosťou 661 KB.

## Staršia sťažnosť

Používatelia upozorňujú na veľkosť tohto priečinka už mesiace. Návod na webe lilting.ch opisuje rovnaký virtuálny stroj s veľkosťou okolo 10 GB a spomína aj prípad s 21,47 GB. Súbory sa podľa neho objavia aj vtedy, keď Cowork nikdy nepoužijete, a po vymazaní sa o pár minút či hodín vrátia.

Návod cituje aj vysvetlenie, ktoré na Hacker News zverejnil Felix Rieseberg z Anthropicu. Úplný virtuálny stroj oddeľuje kód spúšťaný Claudom lepšie ako kontajner a menej technickí používatelia musia potvrdzovať menej povolení. Rieseberg zároveň pripúšťa, že ide o skutočný kompromis. Návod opisuje stav z marca 2026 a oficiálny vypínač neuvádza. Vyjadrenie firmy k tomuto auditu sme nenašli.

## Obmedzenia auditu

Čísla pochádzajú z jediného počítača, u vás môžu byť iné. InfoQ dodáva, že veľká časť voľného miesta po čistení vznikla tým, že macOS vymazal vlastné odkladacie súbory a snímky disku. Údaje z relácií sú navyše viazané na zariadenie a organizáciu, takže sa s vaším účtom samy neprenesú na nový Mac.

## Čo to znamená pre vašu firmu

Na notebooku s 256 GB diskom predstavuje 23,6 GB približne 9 % kapacity. Ak aplikáciu používa viac kolegov, pozrite si tento priečinok skôr, než kúpite väčšie disky alebo začnete podozrievať iný program.

Téma má aj stránku ochrany údajov. Súbory z relácií môžu obsahovať dokumenty klientov a zostávajú v počítači na mieste, kam sa málokto pozrie. Pridajte priečinok do svojho zoznamu pri odovzdávaní, predaji alebo mazaní počítača. Rozhodnite aj o tom, či má byť v zálohách, pretože 19 GB nahraditeľných systémových súborov spomaľuje každú úplnú zálohu.

Zdroje: [InfoQ](https://www.infoq.com/news/2026/12/claude-local-machine/), [lilting.ch](https://lilting.ch/en/articles/claude-code-cowork-vm-macos)
