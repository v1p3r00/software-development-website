---
title: "Open-source GPU Unlock zvyšuje na Linuxe výkon RTX 3090 Ti v BF16"
description: "Projekt od Zagitta podľa správ zvyšuje výkon BF16 z 87,5 na 157 TFLOPS a inferenciu vo vLLM až o 36 percent."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hardvér, grafika, linux, reverzné inžinierstvo]
date: 2026-10-24 18:15
---

Projekt s otvoreným zdrojovým kódom GPU Unlock dokáže na Linuxe zvýšiť výpočtový výkon starších kariet Nvidia GeForce pre AI tým, že odstráni obmedzenie, ktoré Nvidia kladie na ich tensorové jadrá. Podľa údajov vývojára vystupujúceho na GitHube pod prezývkou Zagitta stúpne výkon GeForce RTX 3090 Ti v operáciách BF16 z 87,5 na 157,4 TFLOPS, teda takmer o 80 %. Wccftech o výsledkoch informoval 24. októbra 2026.

## Obmedzenie, ktoré odstraňuje

Tensorové jadrá sú jednotky v GPU Nvidia, ktoré urýchľujú maticové výpočty používané v AI. Podľa dokumentácie projektu Nvidia obmedzuje tensorové jadrá GeForce na polovičnú rýchlosť pri výpočtoch FP16, BF16 a TF32 s akumuláciou výsledkov v FP32, kým rovnaký kremík v profesionálnych kartách RTX série A beží plnou rýchlosťou. Dokumentácia to označuje za segmentáciu trhu.

## Ako to funguje

Podľa stránky projektu na GitHube je GPU Unlock modul jadra Linuxu. Spúšťa sa z initramfs ešte predtým, ako kartu prevezme ovládač Nvidia, zmení nastavenia rýchlosti a potom GPU resetuje. Projekt uvádza, že nejde o upravený ovládač ani o upravený VBIOS, takže do karty sa nič neflashuje. Pôsobí iba na karty uvedené v parametri pri štarte jadra. Článok Wccftech opisuje metódu inak, ako oklamanie ovládača, aby kartu považoval za profesionálny model. Vlastná dokumentácia projektu je priamejším zdrojom.

Dokumentácia zdôrazňuje aj to, že samotné výpočty sa nemenia: výsledky sú bitovo rovnaké, mení sa iba rýchlosť.

## Čísla

Pre RTX 3090 Ti uvádza vývojár:

- BF16: z 87,50 na 157,41 TFLOPS
- FP16: z 87,46 na 118,39 TFLOPS
- TF32: z 42,58 na 82,61 TFLOPS

RTX 3080 vraj stúpne v FP16 a BF16 z 65 na približne 110 TFLOPS pri predvolenom limite 320 W. V inferenčnom engine vLLM bolo spracovanie dlhého kontextu rýchlejšie o 33 až 36 % a čas do prvého tokenu klesol o 25 %. Generovanie tokenov zostalo približne rovnaké, pretože závisí najmä od priepustnosti pamäte, ktorú odomknutie nemení. Hry ani výpočty INT8, FP8 a INT4 sa nezrýchlia.

## Podpora a výhrady

Stabilným cieľom sú karty RTX 30. Dokumentácia projektu teraz uvádza podporu RTX 20 a RTX 40 ako experimentálnu a karty RTX 50 podporované nie sú. Na notebookoch sa odomknutie môže potichu stratiť, ak sa dedikovaná GPU úplne vypne. Modul má licenciu GPL-2.0, firmvér Nvidia, ktorý používa, však zostáva pod podmienkami Nvidie. Karty môžu byť aj teplejšie. Nvidia sa nevyjadrila.

Pre ľudí, ktorí spúšťajú lokálne modely AI na použitých kartách RTX 3090, obľúbených pre 24 GB pamäte, projekt prináša veľké zrýchlenie bez nového hardvéru.

Písali o tom aj: [AI Weekly](https://aiweekly.co/alerts/zagitta-releases-gpu-unlock-lifts-fp16bf16-caps-on-rtx-3000s)

Zdroj: [Wccftech](https://wccftech.com/nvidia-geforce-rtx-3090-ti-gets-nearly-80-fp16-bf16-compute-boost-with-linux-based-unlocking-trick/), 24. októbra 2026
