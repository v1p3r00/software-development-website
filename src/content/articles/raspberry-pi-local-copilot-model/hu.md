---
title: "Teljesen offline fut egy kódolási asszisztens a Raspberry Pi 5-ön"
description: "Martin Woodward leírása a qwen2.5-coder 1.5B modellt futtatja AI HAT+ 2-n, a LiteLLM-en át OpenAI-kompatibilis API-val."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 egylapos számítógép"
coverCredit: "Fotó: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-hírek, maker, elektronika, AI]
date: 2026-11-29 05:15
---

Martin Woodward, a GitHub munkatársa megmutatta, hogyan lehet a GitHub Copilot parancssori eszközét egy kis kódolómodellel használni, amely teljesen egy Raspberry Pi 5-ön fut, felhőkapcsolat nélkül. A megoldásról Donald Papp írt a Hackadayn 2026. november 28-án, Woodward októberi útmutatója alapján.

## A hardver

A megoldás egy 8 GB RAM-os Raspberry Pi 5-öt és a hivatalos Raspberry Pi AI HAT+ 2 bővítőt használja. A HAT-on egy Hailo-10H gyorsító van, amely INT4 terhelésnél 40 TOPS teljesítményű, és saját 8 GB memóriával rendelkezik. Woodward a hivatalos 27 W-os USB-C tápot, aktív hűtőt és gyors microSD kártyát is felsorol. Az útmutató szerint az egész összeállítás legfeljebb 25,5 W-ot vesz fel.

## A szoftver

A modell a qwen2.5-coder 1,5 milliárd paraméteres változata. A Hailo futtatókörnyezete a hailo-ollama segítségével futtatja a modellt, amely Ollama-kompatibilis felületet kínál. A LiteLLM ezt OpenAI-kompatibilis API-vá alakítja, a GitHub Copilot CLI pedig környezeti változókkal erre mutat. Mindkét szerver futhat systemd szolgáltatásként, így induláskor elindulnak. Szerkesztőintegráció nincs: a felhasználó SSH-n csatlakozik a képernyő nélküli Pi-hez, és a `copilot` parancsot futtatja.

A Hackaday szerint az adatvédelmi előny egyértelmű: a megoldás nem hív távoli API-t, minden helyben és teljesen offline fut.

## Mennyire működik

Sem a Hackaday, sem az útmutató nem közöl token/másodperc adatot. A Hackaday szerint a modell elfogadható tempóban fut. Woodward nyíltan beszél a korlátokról. Nem lesz olyan áteresztőképessége, mint a felhős modelleknek, de egy ilyen kis dobozhoz meglepően jól működik. Bonyolultabb kéréseknél sokkal pontosabban kell fogalmazni, mint egy élvonalbeli modellnél. A beállítás 3072 tokenben korlátozza a bemenetet és 1024-ben a kimenetet.

Woodward gyors feladatokra használja, például összefoglalókra és első vázlatokra, nehezebb munkához felhős modellekre vált. A gyorsítón más kis modellek is futnak, köztük a deepseek_r1:1.5b, a llama3.2:1b és a qwen2.5:1.5b.

## Miért érdekes

Egy helyi kódolóasszisztens a felhasználó saját hardverén tartja a forráskódot, ami érzékeny projekteknél és kapcsolat nélküli munkánál fontos. A Pi nem váltja ki a nagy felhős modelleket, de megmutatja, mennyit fejlődtek a kis modellek és az olcsó gyorsítók.

Erről írt még a [Martin Woodward útmutatója](https://woodwardweb.com/post/2026/10/raspberry-pi-ai-hat-local-models-for-copilot/).

Forrás: [Hackaday](https://hackaday.com/2026/11/28/copilot-runs-on-raspberry-pi-and-this-time-its-local/), 2026. november 29.
