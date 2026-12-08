---
title: "Linux 7.2 pridáva plánovanie s ohľadom na cache a rýchlejšie ext4 a Btrfs"
description: "Prispelo viac ako 2 100 ľudí a odstránilo sa vyše 13 000 riadkov kódu emulácie i486."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, jadro]
date: 2026-08-17 02:15
---

Linux 7.2 je vonku. Nové jadro vyšlo v nedeľu 16. augusta 2026 po deväťtýždňovom vývojovom cykle a OMG! Ubuntu o ňom informoval v ten istý deň. Kód prispelo viac ako 2 100 ľudí. Hlavnými zmenami sú plánovanie s ohľadom na cache, rýchlejšie súborové systémy a veľké upratovanie starého kódu.

## Vlákna bližšie k svojej cache

Najviac diskutovanou novinkou je plánovanie s ohľadom na cache. Moderné procesory AMD a Intel často delia jadrá do viacerých skupín, každú s vlastnou zdieľanou cache. Keď plánovač presúva vlákna jedného programu medzi týmito skupinami, spoločné dáta musia putovať tam a späť, čo sa označuje ako cache bouncing. Linux 7.2 sa snaží držať vlákna toho istého procesu na jadrách so spoločnou cache. Prestane s tým, keď proces využíva viac ako 25 % času procesora alebo viac ako tretinu záťaže domény cache, aby jeden vyťažený program nevytlačil všetko ostatné. Najviac získajú procesory s viacerými doménami cache.

## Rýchlejšie úložiská a pamäť

Súborové systémy sa zrýchlili plošne. Btrfs predvolene zapína veľké fólie a priame I/O už nebeží sériovo, čo zvyšuje rýchlosť zápisu až o 59 %. Nové limity spätného zápisu pridávajú ďalších 15 % pri sekvenčnom zápise. Ext4 odstraňuje súperenie o zámky a uviaznutia vo funkcii fast commit pri veľkej záťaži a malé náhodné 4K čítania na NVMe diskoch s io_uring pollingom sú asi o 5 % rýchlejšie. Zápis do exFAT je po prechode na iomap pri veľkej záťaži rýchlejší až o 87 % a ovládač NTFS podporuje symbolické odkazy Windows.

Zmeny v kóde MGLRU na uvoľňovanie pamäte priniesli v teste MongoDB až o zhruba 30 % vyšší výkon a menej nečakaných ukončení pre nedostatok pamäte. Oprava zamykania pri rúrach prináša v niektorých záťažiach zlepšenie o 6 až 28 %.

## Starý kód preč

Z jadra zmizlo viac ako 13 000 riadkov emulácie procesora i486, 40 rokov starý ovládač grafických kariet Hercules, sieťovanie AppleTalk a ovládače ARCnet pre ISA a PCMCIA. Spravodlivejší plánovač GPU bol na poslednú chvíľu vrátený späť, pretože na niektorých grafických kartách AMD spôsoboval spomalenie. Podľa LWN nesie asi 5 % commitov v tomto vydaní značku Assisted-by, ktorá označuje použitie nástrojov AI.

## Nový hardvér

Podpora hardvéru zahŕňa serverové procesory AMD Zen 6 EPYC, počiatočnú podporu HDMI 2.1 FRL v ovládači AMDGPU, 12-palcový Surface Pro, karty MediaTek MT7927 s Wi-Fi 7, 10 Gb/s USB adaptéry Realtek, zadné tlačidlá ovládača DualSense Edge a ovládač pre handheldy OneXPlayer od Valve. Nový protokol USB4STREAM umožňuje priame prenosy medzi zariadeniami cez káble USB4 a Thunderbolt.

## Čo príde ďalej

Otvorilo sa okno na začleňovanie zmien pre Linux 7.3. Podľa Canonicalu je Linux 7.2 cieľovým jadrom pre Ubuntu 26.10 a používatelia Ubuntu 26.04 LTS by mali novšie jadro dostať cez balík podpory hardvéru začiatkom roka 2027.

Písali o tom aj [Phoronix](https://phoronix.com/news/Linux-7.2-Released).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-7-2-cache-aware-scheduling-ext4-btrfs), 17. augusta 2026
