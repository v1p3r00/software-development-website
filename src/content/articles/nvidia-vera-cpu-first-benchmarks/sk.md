---
title: "88-jadrový procesor NVIDIA Vera v prvých testoch predbieha EPYC aj Xeon"
description: "Prvé výsledky ukazujú asi o 63 % viac ako Grace."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hardvér, čipy, servery]
date: 2026-05-26 18:45
---

Prvé nezávislé testy serverového procesora Nvidia Vera ukazujú, že v celkovom výkone prekonáva AMD EPYC aj Intel Xeon. Wccftech 26. mája 2026 informoval o výsledkoch, ktoré pochádzajú z linuxového testovacieho webu Phoronix. Vera je procesor na architektúre Arm s 88 vlastnými jadrami Olympus, navrhnutý na agentickú AI a inferenciu.

## Výsledky

Phoronix spustil širokú sadu testov a porovnal geometrický priemer všetkých výsledkov. V tomto meradle bola Vera o 63 percent rýchlejšia než jej predchodca, 72-jadrový procesor Nvidia Grace. Oproti AMD EPYC 9575F, 64-jadrovému čipu Zen 5 s taktom až 5 GHz, bola rýchlejšia o 10 percent. Proti Intel Xeon 6980P, 128-jadrovému procesoru Granite Rapids, mala náskok 55 percent.

Phoronix označil Veru za najvýkonnejší serverový procesor ARM pre Linux, aký testoval. Je to silný výsledok pre dizajn Arm, ktorý súperí s najnovšími serverovými čipmi x86 vo všeobecných úlohách, nielen v úlohách vyladených pre vlastné platformy Nvidie.

## Výhrady

Výsledky majú obmedzenia. Testovaná Vera bola skorým predprodukčným hardvérom, takže finálne systémy sa môžu správať inak. Phoronix tiež nesmel spustiť ani zverejniť testy výkonu na watt, takže jedno z hlavných tvrdení Nvidie o čipe nikto nezávisle neoveril.

Nvidia tvrdí, že Vera prináša o 50 percent vyšší výkon, dvojnásobný výkon na watt a štvornásobnú hustotu na rack oproti tradičným procesorom x86. Phoronix z toho mohol overiť len čistú rýchlosť.

## Prečo Nvidia vyrába CPU

Nvidia je známa najmä grafickými procesormi, no vo svojich platformách pre dátové centrá ich spája s vlastnými procesormi Arm. Prvým bol Grace a Vera ho nahrádza ako CPU v systémoch AI ďalšej generácie. V klastroch AI má CPU na starosti prípravu dát, riadenie a ďalšie úlohy okolo GPU a agentické úlohy AI kladú na tieto univerzálne časti väčší dôraz.

Procesor, ktorý dobre funguje aj samostatne, dáva Nvidii silnejšiu pozíciu v dátových centrách, kde trhu so serverovými procesormi dlho dominujú AMD a Intel. Či sa bude Vera vo veľkom predávať aj samostatne, alebo najmä ako súčasť kompletných systémov Nvidie, sa ešte ukáže. Úplné výsledky sú v recenzii na Phoronixe.

Zdroj: [Wccftech](https://wccftech.com/nvidia-vera-cpu-outperforms-amd-epyc-intel-xeon-in-debut-benchmarks/), 26. mája 2026
