---
title: "Canonical testuje Steam snap pre ARM64 Ubuntu"
description: "Hry pre x86 spúšťa cez emuláciu FEX."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, hry, linux, ARM]
date: 2026-01-09 06:15
---

Canonical vydal na testovanie ARM64 verziu Steam snapu. OMG! Ubuntu 9. januára 2026 informoval, že balík umožní používateľom Ubuntu na počítačoch s ARM nainštalovať Steam, hoci Valve oficiálnu ARM verziu klienta neponúka.

## Ako to funguje

Snap obsahuje bežného klienta Steam pre x86-64 (amd64) spolu s FEX, emulátorom, ktorý prekladá kód x86 tak, aby bežal na procesoroch ARM. Valve financuje vývoj FEX pre pripravovaný VR headset Steam Frame s čipom Snapdragon.

Popri Steam snape Canonical testuje aj ARM64 verziu balíka gaming-graphics-core24, ktorý prináša zodpovedajúcu grafickú vrstvu Mesa. Výzvu na testovanie zverejnil na fóre Ubuntu Discourse Mitchell Augustin z distribučného tímu Canonicalu.

Snap je podľa popisu experimentálny, bez záruky a oficiálnej podpory a poskytovaný v rámci možností. Problémy treba hlásiť Canonicalu, nie Valve.

## Prvé výsledky

Testovalo sa na NVIDIA DGX Spark, kompaktnej pracovnej stanici pre AI, ktorej základný model stojí približne 3 000 dolárov. Cyberpunk 2077 tam cez Proton so zapnutým DLSS bežal rýchlosťou vyše 200 snímok za sekundu. Counter-Strike 2 zvládal niekoľkohodinové hranie bez problémov a Portal 2 aj DOTA 2 bežali bez väčších chýb. OMG! Ubuntu poznamenal, že na skromnejšom ARM hardvéri budú výsledky nižšie.

## Ako ho vyskúšať

Kto predtým nainštaloval Steam metódou fex_autoinstall, mal by ju najprv odstrániť príkazom `sudo apt remove steam-launcher`. Snap sa inštaluje príkazom `sudo snap install --candidate steam`. Na počítačoch Mac s Apple Silicon a Asahi Linuxom nefunguje pre veľkosť pamäťovej stránky 16K.

## Širší kontext

Ubuntu čoraz viac investuje do podpory spotrebiteľských notebookov a stolných počítačov s ARM. Valve v rozhovore pre The Verge uviedlo, že dúfa, že časom prinesie SteamOS aj na ARM handheldy.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/steam-snap-arm64-ubuntu-gaming-performance), 9. januára 2026
