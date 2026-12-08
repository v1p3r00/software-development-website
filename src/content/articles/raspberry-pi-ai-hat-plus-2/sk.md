---
title: "Raspberry Pi AI HAT+ 2 spúšťa jazykové modely lokálne"
description: "Doska za 130 dolárov ponúka 40 TOPS a 8 GB RAM."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Jednodoskový počítač Raspberry Pi 4"
coverCredit: "Foto: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-správy, hardvér, Raspberry Pi, AI]
date: 2026-01-15 20:45
---

Raspberry Pi predstavil AI HAT+ 2, rozširujúcu dosku pre Raspberry Pi 5, ktorá dokáže lokálne spúšťať menšie generatívne modely AI. Firma ju ohlásila 15. januára 2026 a OMG! Ubuntu o nej písal v ten istý deň. Stojí 130 dolárov (125 libier) a predáva sa cez schválených predajcov Raspberry Pi.

## Čo je na doske

AI HAT+ 2 používa akcelerátor Hailo-10H s inferenčným výkonom 40 TOPS (INT4). Na rozdiel od pôvodného AI HAT+ má vlastných 8 GB RAM, takže modely sa nemusia deliť o pamäť Pi. Raspberry Pi ju označuje za svoj prvý produkt AI určený pre generatívnu AI.

V počítačovom videní, napríklad pri rozpoznávaní objektov YOLO, odhade pózy a segmentácii scény, je výkon zhruba rovnaký ako pri 26 TOPS verzii prvého AI HAT+.

## Modely pri uvedení

Doska podporuje na Raspberry Pi 5 tieto jazykové modely:

- DeepSeek-R1-Distill, 1,5 miliardy parametrov
- Llama 3.2, 1 miliarda parametrov
- Qwen2.5-Coder, 1,5 miliardy parametrov
- Qwen2.5-Instruct, 1,5 miliardy parametrov
- Qwen2, 1,5 miliardy parametrov

Väčšie modely majú prísť neskôr. Príklady Raspberry Pi používajú server hailo-ollama z vývojárskej zóny Hailo a rozhranie Open WebUI na lokálny chat, pomoc s programovaním, preklad a opis obrazu z kamery pomocou vizuálno-jazykového modelu. Doska podporuje aj dolaďovanie jazykových modelov metódou LoRA, adaptéry sa kompilujú nástrojom Hailo Dataflow Compiler.

Podľa Raspberry Pi AI HAT+ 2 spracúva všetko lokálne a bez sieťového pripojenia, a preto funguje spoľahlivo a s nízkou latenciou.

## Otázky ceny a výkonu

Doska funguje len s Raspberry Pi 5 a stojí viac ako dvojnásobok Pi 5 so 4 GB. Prvá generácia AI HAT+ sa naďalej predáva za približne 68 libier (13 TOPS) a 105 libier (26 TOPS), nie je však určená na generatívnu AI.

OMG! Ubuntu upozornil na test Jeffa Geerlinga, podľa ktorého jazykové modely bežali rýchlejšie na samotnom procesore Pi 5 než na Hailo-10H.
Písali o tom aj: https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/raspberry-pi-ai-hat-2-runs-llms), 15. januára 2026
