---
title: "Karta NVIDIA A30X má po úprave s Raspberry Pi za 5 dolárov dvojnásobok jadier"
description: "Odomknutá NVIDIA A30X má 7 168 jadier CUDA, viac než model A100. Výkon však brzdí limit spotreby 230 W a postup nie je zverejnený."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Doska Raspberry Pi zhora"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-správy, hardware, gpu]
date: 2026-12-23 07:22
image: /articles/nvidia-a30x-raspberry-pi-unlock/share-sk.jpg
---

Serverová karta NVIDIA A30X má po úprave 7 168 aktívnych jadier CUDA namiesto pôvodných 3 584. Za úpravou stojí Greg Sky a použitým nástrojom je Raspberry Pi Pico 2, doska s mikrokontrolérom za 5 dolárov. Výsledok je zverejnený na sieti X a web Wccftech o ňom informoval 21. decembra.

## Čo sa podarilo odomknúť

A30X spája na jednej karte grafický procesor generácie Ampere a sieťový procesor BlueField-2. Grafický procesor používa čip GA100, rovnaký ako drahší model A100. NVIDIA časť čipu vo výrobe vypína, aby z neho vznikli rôzne modely.

Karta má po úprave tieto parametre:

- 112 aktívnych streaming multiprocesorov namiesto 56
- 7 168 jadier CUDA namiesto 3 584
- päť hardvérových dekodérov videa namiesto štyroch

Bežná A100 má 6 912 jadier CUDA, upravená karta ich má teda viac. Úplný čip GA100 obsahuje 8 192 jadier.

## Nameraný výkon

V zverejnených testoch dosiahla karta 16,2 TFLOPS vo výpočtoch FP32. Oficiálna hodnota pre A30X je 10,3 TFLOPS, nárast je teda približne 57 %. Vo formáte FP16, ktorý je bežný pri AI, dosiahli jadrá Tensor 147,6 TFLOPS. Priemer v 60-sekundovom záťažovom teste FP16 bol 130,5 TFLOPS. Neopraviteľné chyby pamäte ani chyby ovládača sa podľa zverejnených údajov neobjavili.

Dvojnásobok jadier nepriniesol dvojnásobný výkon. Podľa Wccftech bráni pridaným jadrám v plnom využití limit spotreby 230 W, o ktorý sa grafický procesor delí so sieťovým. Priame porovnanie tej istej karty pred úpravou a po nej v rovnakých podmienkach zatiaľ nikto nezverejnil.

## Postup nie je verejný

Greg Sky presný postup neprezrádza. Wccftech predpokladá techniku podobnú tej, ktorá sa použila pri karte CMP 170HX určenej na ťažbu kryptomien. Potvrdené to nie je.

Tento starší prípad je známy od novembra. Tom's Hardware vtedy opísal prácu, pod ktorou je podpísané meno Kate. Presne načasované výkyvy napätia umožnili zápis do poistiek čipu, ktoré určujú, čo je v ňom aktívne. Na deviatich testovaných kartách fungovalo 80 GB pamäte a na jednej 64 GB. NVIDIA o slabine vie. Podľa Tom's Hardware však s už predanými kartami veľa neurobí a zmeny poistiek sú trvalé.

## Nemusí to fungovať na každej karte

Výrobcovia čipov často vypínajú jednotky preto, že sú chybné. Wccftech preto upozorňuje, že iná karta A30X nemusí dať rovnaký výsledok. Chybná jednotka môže po opätovnom zapnutí spôsobiť nesprávne výpočty alebo pády.

## Čo to znamená pre vašu firmu

Na takejto úprave firemný hardvér nestavajte. Postup nie je zverejnený, výsledok sa líši od karty ku karte a pri upravenej karte neočakávajte uznanie záruky. Chyba vo výpočte stojí firmu zvyčajne viac než vhodná karta alebo prenajatý výkon v cloude.

Správa je však dôležitá, ak kupujete použité akcelerátory. Upravená karta môže hlásiť viac jadier alebo pamäte, než mal model pôvodne. Vyžiadajte si od predajcu presné označenie a sériové číslo, porovnajte parametre s údajmi od firmy NVIDIA a pred zaplatením spustite dlhý záťažový test.

Zdroje: [Wccftech](https://wccftech.com/modder-uses-5-raspberry-pi-to-double-nvidia-a30x-gpus-cuda-core-count-to-7168-unlocking-more-cores-than-an-a100/), [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/techie-turns-usd2-500-cmp-170hx-8gb-mining-card-into-a-full-fat-a100-80gb-with-voltage-glitching-carefully-blowing-onboard-fuses-to-unlock-entire-vram-and-shader-modules)
