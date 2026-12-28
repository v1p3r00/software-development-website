---
title: "Linux 7.5 sa vďaka oprave od Microsoftu rýchlejšie spustí na strojoch so stovkami procesorov"
description: "Zmena od Saurabha Sengara z Microsoftu skracuje spúšťanie procesorov o 175 ms na virtuálnom stroji so 640 vCPU. Je zaradená do Linuxu 7.5."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rady superpočítača v zariadení NASA"
coverCredit: "Foto: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-správy, linux, cloud]
date: 2026-12-28 07:07
image: /articles/linux-7-5-many-core-boot/share-sk.jpg
---

Linux 7.5 sa bude rýchlejšie spúšťať na serveroch a virtuálnych strojoch s veľmi veľkým počtom procesorov. Phoronix 26. decembra informoval, že do nového jadra je zaradená oprava od Saurabha Sengara z Microsoftu. Na virtuálnom stroji Hyper-V so 640 virtuálnymi procesormi skracuje fázu zapínania procesorov z 1005 na 830 milisekúnd.

## Čo zdržovalo

Zmena sa týka časti jadra s názvom workqueue. Tá spúšťa drobné úlohy na pozadí pre ovládače a ďalšie súčasti systému. Prácu vykonávajú skupiny vlákien, takzvané pooly, a väčšina z nich patrí ku konkrétnemu procesoru.

Vždy, keď sa pri štarte zapol ďalší procesor, funkcia `workqueue_online_cpu()` prešla všetky pooly v systéme vrátane tých, ktoré patrili iným procesorom. S počtom procesorov rastie počet poolov aj počet prechodov. Náklady preto rastú s druhou mocninou počtu procesorov a dvojnásobok CPU znamená približne štvornásobok práce.

Na notebooku so 16 vláknami si to nikto nevšimne. Na testovacom stroji so 640 vCPU však jeden prechod trval 277 mikrosekúnd a spolu to bolo asi 177 milisekúnd.

## Čo sa mení

Nový kód prezerá iba pooly procesora, ktorý sa práve zapína, a pooly, ktoré k žiadnemu procesoru viazané nie sú. Výsledky merania na stroji Hyper-V:

- Čas na jeden procesor klesol z 277 na 7,5 mikrosekundy.
- Prechod poolov pri 639 procesoroch klesol zo 177,1 na 4,8 milisekundy.
- Celá fáza spúšťania procesorov `smp_init()` trvá 830 namiesto 1005 milisekúnd, teda asi o 17 percent menej.

Keďže pôvodné náklady rástli kvadraticky, prínos je väčší na väčších strojoch a na malých je takmer nulový. Čísla pochádzajú z opisu opravy a platia pre jeden typ virtuálneho stroja, na inom hardvéri sa môžu líšiť.

## Niečo dostanú aj telefóny

V tom istom balíku zmien je aj druhé zlepšenie od Samuela Wu z Googlu. Keď zariadenie prechádza do režimu spánku, jadro zmrazí určité úlohy na pozadí a po prebudení ich znova uvoľní. Po novom vynechá fronty, ktoré sa zmraziť aj tak nedajú. Na telefóne Google Pixel 9 sa tým oneskorenie pri uspávaní zlepšilo o 4 až 5 percent.

## Prečo tu záleží na milisekundách

Fyzický server strávi oveľa viac času kontrolami firmvéru než týmto krokom. Virtuálne stroje väčšinu z nich preskočia a spúšťajú sa často, takže je na nich každá fáza viditeľnejšia. Poskytovatelia cloudu na tom pracujú roky. Rýchlejší štart jadra na veľkých viacjadrových systémoch bol témou už na konferencii Linux Plumbers v septembri 2024.

Oprava je jednou z mnohých výkonových zmien v Linuxe 7.5. Už skôr sme písali o rýchlejšom výpise priečinkov a rýchlejšom zápise na USB kľúče v tej istej verzii.

## Čo to znamená pre vašu firmu

Ak prevádzkujete bežné webové servery s 2 až 64 procesormi, rozdiel nepocítite a s aktualizáciou sa pre túto zmenu ponáhľať nemusíte. Prínos majú firmy, ktoré si prenajímajú veľmi veľké virtuálne stroje na databázy, simulácie alebo AI úlohy, najmä ak ich spúšťajú podľa potreby.

Nastavovať netreba nič. Zlepšenie príde spolu s jadrom, teda vtedy, keď vaša distribúcia prejde na verziu 7.5 alebo novšiu. Distribúcie s dlhodobou podporou zvyčajne zostávajú pri staršom jadre a o prenesení opravy rozhoduje ich dodávateľ.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Workqueue), [Linux Plumbers Conference 2024](https://lpc.events/event/18/contributions/1817/)
