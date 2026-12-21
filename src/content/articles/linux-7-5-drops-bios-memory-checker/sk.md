---
title: "Linux 7.5 odstraňuje kontrolu poškodenia pamäte BIOS-om, ktorá od roku 2021 nefunguje"
description: "Záplata od Red Hatu pre Linux 7.5 maže x86 kontrolu poškodenia spodnej pamäte firmvérom BIOS. Prestala fungovať v Linuxe 5.13 a nikto si to nevšimol."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Základná doska s komponentmi"
coverCredit: "Foto: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-správy, linux, jadro]
date: 2026-12-21 07:13
image: /articles/linux-7-5-drops-bios-memory-checker/share-sk.jpg
---

Jadro Linuxu prichádza o ladiacu funkciu, ktorá potichu prestala fungovať pred viac ako piatimi rokmi. Záplata, ktorá odstraňuje kontrolu poškodenia pamäte BIOS-om na x86, je súčasťou upratovacích zmien x86 odoslaných do zlučovacieho okna Linuxu 7.5, informoval v sobotu 19. decembra web Phoronix. Autorom záplaty je inžinier Red Hatu Luiz Capitulino.

Kontrolu ovládala voľba zostavenia `X86_CHECK_BIOS_CORRUPTION` a parameter pri štarte `memory_corruption_check`. Po zapnutí sledovala prvých 64 KiB fyzickej pamäte a každých šesťdesiat sekúnd ich prehľadala. Cieľom bolo odhaliť chybný firmvér BIOS, ktorý zapisoval do spodnej pamäte, ktorá mu nepatrila, napríklad pri uspaní a prebudení.

## Prečo sa pokazila

Podľa popisu druhej verzie záplaty, ktorú autor 20. júla poslal do mailing listu jadra Linuxu, funkcia rezervuje prvých 64 KiB, vynuluje ich a pravidelne kontroluje. Dve zmeny, ktoré sa v roku 2021 dostali do Linuxu 5.13, presunuli rezervácie pamäte na skoršiu fázu štartu. Jedna zjednotila skoré rezervácie pamäte, druhá vždy rezervuje prvý megabajt RAM. Odvtedy je táto spodná pamäť rezervovaná ešte pred spustením kontroly, takže kontrola už neplní svoju úlohu.

Capitulino píše, že oprava zmenou poradia by možno bola možná, ale neoplatí sa, pretože jadro k tejto pamäti aj tak nikdy nepristupuje. Phoronix dodáva, že chybu viac ako päť rokov nikto nenahlásil a prínos kontroly na moderných systémoch je veľmi sporný.

## Dlhá cesta k odstráneniu

Kontrola pochádza z roku 2008, keď vývojári jadra riešili notebooky, ktorých firmvér pri uspaní a prebudení poškodzoval spodnú pamäť. Vždy išlo o ladiaci nástroj, ktorý bolo treba zapnúť, a aj to vysvetľuje, prečo si jej poruchu nikto nevšimol. Systém so zapnutou voľbou jednoducho prestal hlásiť problémy, a to vyzeralo presne tak, ako keby žiadne problémy neboli. Vývojári v minulosti dokonca diskutovali o rozšírení kontroly na prvých 640 KiB, čo ukazuje, že funkciu kedysi brali vážne.

Odstránenie trvalo väčšinu roka 2026. Prvá verzia záplaty sa v mailing liste jadra objavila v januári, druhá, prepracovaná verzia s lepším popisom nasledovala v júli a potom sa dostala medzi zmeny pre Linux 7.5.

## Čo záplata odstraňuje

Záplata maže 266 riadkov v deviatich súboroch a nepridáva žiadny. Najväčšou časťou je súbor `arch/x86/kernel/check.c` so 187 riadkami, ktorý mizne úplne. Zmena odstraňuje aj súvisiace položky Kconfig, voľbu z predvolených 32-bitových a 64-bitových konfigurácií, hlavičkový súbor s pomocnými funkciami pre BIOS EBDA a dokumentáciu k parametru pri štarte.

Odstránenie prichádza spolu s mnohými ďalšími zmenami pre Linux 7.5, ktoré Phoronix sleduje pred otvorením zlučovacieho okna. To sa otvára po vydaní Linuxu 7.4.

## Čo to znamená pre vás

- Ak máte v príkazovom riadku jadra `memory_corruption_check`, pri prechode na Linux 7.5 ho odstráňte. Voľba prestane existovať a od Linuxu 5.13 aj tak nerobila nič užitočné.
- Správcovia jadier v distribúciách a vstavaných systémoch by mali z konfigurácií vyradiť `X86_CHECK_BIOS_CORRUPTION`, aby sa vyhli varovaniam.
- Na ochrane pred chybným firmvérom sa v praxi nič nemení. Jadro už teraz drží prvý megabajt RAM rezervovaný a nepoužíva ho.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-Dropping-BIOS-Mem-Check), [LKML, záplata vo verzii 2](https://lkml.iu.edu/2607.2/08698.html)
