---
title: "Tetris na FPGA funguje bez procesora, softvéru aj obrazovej pamäte"
description: "Otvorený projekt vytvára hru, obraz cez HDMI aj hudbu priamo v logických obvodoch na malej vývojovej doske Sipeed Tang Primer 20K."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, maker]
date: 2027-01-01 07:07
image: /articles/fpga-tetris-without-cpu/share-sk.jpg
---

Nový projekt pre domácich konštruktérov ukazuje Tetris, ktorý beží bez procesora. Hernú logiku, obraz aj zvuk vytvárajú digitálne obvody v čipe FPGA. Autorom projektu je Dilshan R Jayakody. Hackaday ho predstavil 30. decembra 2026 a celý zdrojový kód je na GitHube.

Hackaday projekt zhŕňa tak, že v ňom nie je procesor, softvér, programová pamäť ani obrazová vyrovnávacia pamäť.

## Čo robí FPGA

Bežná počítačová hra je zoznam inštrukcií, ktoré procesor číta jednu po druhej. FPGA funguje inak. Je to čip plný malých logických blokov a vývojár určuje, ako budú prepojené. Po nahratí návrhu sa čip správa ako obvod postavený na jedinú úlohu.

Tento návrh je napísaný v jazyku Verilog, ktorý slúži na opis hardvéru. Všetky časti pracujú súčasne. Jeden obvod kontroluje, či diel do niečoho narazil, druhý počíta body a tretí posiela obraz do monitora.

Hackaday to prirovnáva k pôvodnému Pongu, ktorý bol tiež zložený z pevnej logiky bez programového kódu. Rozdiel je v tom, že FPGA môže neskôr dostať nový návrh, kým obvody Pongu boli natrvalo prispájkované.

## Obraz vzniká za behu

Grafický hardvér zvyčajne drží celý obraz v pamäti, v takzvanom frame bufferi. Pri rozlíšení 640 x 480 je to viac ako 300-tisíc bodov. Tento návrh takú pamäť nemá, a tak musí obvod poznať správnu farbu presne vtedy, keď ju monitor potrebuje.

Technické údaje zo stránky projektu:

- **Doska:** Sipeed Tang Primer 20K s čipom Gowin GW2A
- **Obraz:** HDMI, 640 x 480 bodov pri 60 Hz
- **Zvuk:** hudba a efekty vytvárané hardvérom, výstup cez 3,5 mm konektor
- **Ovládanie:** tlačidlá na doske alebo pripojený joystick
- **Licencia:** MIT, kód teda môžu používať a meniť aj iní

## Pravidlá sú kompletné

Hracie pole je široké 10 a vysoké 20 blokov. Úroveň sa zvýši po každých desiatich odstránených riadkoch. Na začiatku klesne diel o riadok každých 48 snímok, teda za 0,8 sekundy. Na 15. úrovni mu stačia tri snímky, čo je dvadsatina sekundy.

Bodovanie je známe. Jeden riadok má na začiatočnej úrovni hodnotu 40 bodov, štyri naraz 1 200 bodov. Hodnota rastie s úrovňou.

Malé svetlá na doske ukazujú, že hra beží, že zmizol riadok alebo že je koniec. Hudbu a efekty možno joystickom stlmiť osobitne.

Projekt uvádza, že je nezávislý a nemá spojenie s firmou The Tetris Company, ktorá spravuje práva na hru.

## Čo to znamená pre vás

Ak sa chcete naučiť pracovať s FPGA, takáto hra sa dobre študuje. Je dosť malá na to, aby sa dala pochopiť, a chyby hneď vidno na obrazovke. Niektoré časti sa dajú použiť aj inde, napríklad výstup HDMI alebo generátor zvuku.

Potrebujete rovnakú dosku alebo trpezlivosť prispôsobiť návrh inej. Projekt vznikol vo vývojovom nástroji Gowin EDA a vyžaduje verziu 1.9.12 alebo novšiu. Nepoužíva hotové bloky iných dodávateľov, takže každú časť si môžete prečítať v zdrojovom kóde.

Rovnaký postup má aj praktické využitie. Obvody bez procesora reagujú v predvídateľnom čase, a preto sa FPGA používajú v meracích prístrojoch, videotechnike a priemyselnom riadení.

Zdroj: [Hackaday](https://hackaday.com/2026/12/30/fpga-tetris-does-it-all-without-a-cpu/), [fpga-tetris na GitHube](https://github.com/dilshan/fpga-tetris)
