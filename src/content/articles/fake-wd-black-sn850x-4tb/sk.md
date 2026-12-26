---
title: "Falošný 4 TB WD_BLACK SN850X vyzeral ako nový, prezradilo ho kopírovanie 400 GB"
description: "Kupujúci zaplatil asi 221 dolárov za použité SSD na čínskom trhovisku Xianyu. V programe vyzeralo takmer nepoužité, jeho kapacita však bola sfalšovaná."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "Disk SSD NVMe"
coverCredit: "Foto: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-správy, hardware, storage]
date: 2026-12-26 07:00
image: /articles/fake-wd-black-sn850x-4tb/share-sk.jpg
---

Použité 4 TB SSD WD_BLACK SN850X kúpené za 1 480 jüanov, teda asi 221 dolárov, na čínskom bazáre Xianyu sa ukázalo ako falzifikát. Prípad opísal 24. decembra web Wccftech podľa príspevku na sieti X od používateľa s menom Clark Kent.

Na prvý pohľad išlo o výhodnú kúpu vo výbornom stave. CrystalDiskInfo, obľúbený program na čítanie údajov o stave disku, ukazoval iba tri hodiny prevádzky. Testy s malými súbormi dosahovali 7 000 MB/s.

## Prezradilo ho veľké kopírovanie

Problém sa ukázal pri kopírovaní 400 GB priečinka. Asi o dve minúty bolo SSD späť v škatuli a pripravené na vrátenie.

H2testw, bezplatný program, ktorý disk zaplní dátami a spätne ich prečíta, potom potvrdil, že udávaná kapacita bola sfalšovaná.

## Tri znaky falzifikátu

Wccftech z prípadu vyberá tri ďalšie kontroly:

- **Program od výrobcu.** SanDisk Dashboard nerozpoznal firmvér disku, takže SSD nevedel overiť ani aktualizovať.
- **Rýchlosť pri dlhom zápise.** Po viac než 150 GB nepretržitého zápisu klesla rýchlosť pod 300 MB/s. Pravý 4 TB SN850X sa podľa článku drží výrazne nad 1 200 MB/s aj po zaplnení rýchlej vyrovnávacej pamäte.
- **Doska s čipmi.** Falzifikát mal čipy iba na jednej strane a vedľa nich prázdne miesta na spájkovanie. Pravý 4 TB model má podľa Wccftechu pamäť na oboch stranách a jednostranné sú len verzie s 1 a 2 TB.

Tri hodiny prevádzky teda nič nedokazovali. Článok upozorňuje, že programy ako CrystalDiskInfo sa dajú ľahko oklamať.

## Prečo bola cena lákavá

Pamäte a úložiská zdraželi a Wccftech spája podobné podvody so súčasným nedostatkom pamätí. Na porovnanie uvádza, že pravý 4 TB Samsung 990 PRO stojí na Amazone 799,99 dolára aj po zľave 300 dolárov. Ponuka za o niečo viac než štvrtinu tejto sumy je dôvodom na opatrnosť.

Ten istý kupujúci má zlú skúsenosť s použitým hardvérom aj z minulosti. Grafická karta RTX 4090 za 2 000 dolárov prešla záťažovým testom FurMark, no nástroj memtest_vulkan našiel chyby v jej videopamäti.

Ide o skúsenosť jedného kupujúceho s jedným diskom. O tom, aké rozšírené sú takéto falzifikáty, nehovorí nič.

## Čo to znamená pre vás

Disk so sfalšovanou kapacitou je nebezpečný tým, že zdanlivo funguje, kým naň neuložíte viac dát, než sa naň v skutočnosti zmestí. Súbory skopírované potom sa môžu stratiť.

Ak kupujete použité alebo nápadne lacné SSD, otestujte ho skôr, než mu zveríte čokoľvek dôležité:

- prázdny disk celý zaplňte programom H2testw a nechajte dáta spätne prečítať
- otvorte program od výrobcu a skontrolujte, či rozpozná model a firmvér
- porovnajte dosku s fotografiami pravého disku s rovnakou kapacitou
- všetko urobte, kým sa dá disk ešte vrátiť

Plaťte spôsobom, ktorý poskytuje ochranu kupujúceho, a obal aj snímky obrazovky s výsledkami si nechajte do konca lehoty na vrátenie.

Zdroj: [Wccftech](https://wccftech.com/4tb-nvme-ssd-scams-counterfeit-wd-black-sn850x-221/)
