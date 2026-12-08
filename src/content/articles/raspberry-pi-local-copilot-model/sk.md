---
title: "Asistent na programovanie beží úplne offline na Raspberry Pi 5"
description: "Návod Martina Woodwarda spúšťa qwen2.5-coder 1.5B na AI HAT+ 2 s API kompatibilným s OpenAI cez LiteLLM."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Jednodoskový počítač Raspberry Pi 4"
coverCredit: "Foto: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-správy, maker, elektronika, AI]
date: 2026-11-29 05:15
---

Martin Woodward z GitHubu ukázal, ako používať nástroj príkazového riadku GitHub Copilot s malým modelom na programovanie, ktorý beží celý na Raspberry Pi 5 bez pripojenia ku cloudu. O riešení informoval 28. novembra 2026 Hackaday v článku s podpisom Donald Papp na základe októbrového návodu.

## Hardvér

Zostava používa Raspberry Pi 5 s 8 GB RAM a oficiálny Raspberry Pi AI HAT+ 2. Na HAT je akcelerátor Hailo-10H s výkonom 40 TOPS pri záťaži INT4 a vlastnými 8 GB pamäte. Návod uvádza aj oficiálny 27 W zdroj USB-C, aktívny chladič a rýchlu kartu microSD. Podľa návodu celá zostava odoberá najviac 25,5 W.

## Softvér

Modelom je qwen2.5-coder vo verzii s 1,5 miliardy parametrov. Runtime od Hailo spúšťa model cez hailo-ollama s rozhraním kompatibilným s Ollama. LiteLLM ho potom prekladá na API kompatibilné s OpenAI a GitHub Copilot CLI sa naň nasmeruje cez premenné prostredia. Oba servery môžu bežať ako služby systemd, takže sa spustia pri štarte. Integrácia s editorom nie je: používateľ sa k Pi bez monitora pripojí cez SSH a spustí `copilot`.

Hackaday zhŕňa výhodu pre súkromie: riešenie nevolá žiadne vzdialené API, všetko beží lokálne a úplne offline.

## Ako dobre funguje

Hackaday ani návod neuvádzajú počet tokenov za sekundu. Podľa Hackaday model beží primeraným tempom. Návod otvorene hovorí o obmedzeniach. Priepustnosť cloudových modelov to nedosiahne, ale na takú malú krabičku to funguje prekvapivo dobre. Pri zložitejších zadaniach treba byť oveľa konkrétnejší než pri špičkovom modeli. Konfigurácia obmedzuje vstup na 3 072 tokenov a výstup na 1 024 tokenov.

Podľa návodu sa hodí na rýchle úlohy ako zhrnutia a prvé verzie textov, na náročnejšiu prácu slúžia cloudové modely. Na akcelerátore bežia aj ďalšie malé modely vrátane deepseek_r1:1.5b, llama3.2:1b a qwen2.5:1.5b.

## Prečo je to zaujímavé

Lokálny asistent na programovanie drží zdrojový kód na vlastnom hardvéri používateľa, čo je dôležité pri citlivých projektoch a pri práci bez pripojenia. Pi nenahradí veľké cloudové modely, ale ukazuje, ako ďaleko sa malé modely a lacné akcelerátory dostali.

Písali o tom aj [návod Martina Woodwarda](https://woodwardweb.com/post/2026/10/raspberry-pi-ai-hat-local-models-for-copilot/).

Zdroj: [Hackaday](https://hackaday.com/2026/11/28/copilot-runs-on-raspberry-pi-and-this-time-its-local/), 29. novembra 2026
