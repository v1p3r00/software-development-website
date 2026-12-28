---
title: "Shotcut 27.1 alfa prináša spracovanie videa cez Vulkan a voliteľného AI pomocníka"
description: "Bezplatný editor videa vie dekódovať, filtrovať aj exportovať na grafickej karte. AI chat je bez nastavenia vypnutý. Stabilná verzia má prísť koncom januára."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, creative-tools, video-production]
date: 2026-12-28 07:05
image: /articles/shotcut-27-1-alpha/share-sk.jpg
---

Bezplatný editor videa Shotcut má ukážku ďalšej veľkej verzie. Alfa verzia 27.1 sa objavila na GitHube 26. až 27. decembra 2026. Prináša nový režim spracovania, ktorý cez rozhranie Vulkan využíva grafickú kartu, a panel Coproducer s voliteľnými AI funkciami. Stabilné vydanie vývojári očakávajú koncom januára 2027.

## Celú prácu zvládne grafická karta

Vulkan je spoločné rozhranie, cez ktoré programy používajú grafické karty rôznych výrobcov. V novom režime môže na karte prebehnúť dekódovanie, filtre, náhľad aj kódovanie, a to vo Windowse, Linuxe aj macOS. Filtre počítajú v 16-bitovej pohyblivej desatinnej čiarke, takže pri viacerých efektoch za sebou zostane zachovaných viac detailov. Phoronix uvádza, že riešenie stojí na knižnici libplacebo.

Režim zapnete v ponuke Settings > Processing Mode > Linear 10-bit (GPU/CPU) > Vulkan (New). Zatiaľ je experimentálny. Poznámky k vydaniu odporúčajú na kartách Nvidia vo Windowse alebo Linuxe vypnúť pri exporte paralelné spracovanie.

Verziu pre Vulkan má už viac ako dvadsať filtrov, napríklad veľkosť a poloha, orezanie, masky, 3D LUT, farebné korekcie, rozmazanie, zaostrenie, žiara či zmena rýchlosti. HDR materiál sa dá previesť na bežné obrazovky viacerými metódami a nový filter zvláda aj opačný smer, z SDR do HDR.

Starší režim OpenGL/Movit je označený za zastaraný. Podľa poznámok k vydaniu z programu pravdepodobne zmizne niekedy v roku 2027.

## Coproducer s AI aj bez nej

Panel Coproducer funguje aj bez umelej inteligencie. Vyhľadáva v používateľskej príručke a spúšťa skripty, ktoré automatizujú časovú os, zoznam klipov, filtre, titulky a export. Súčasťou je päť ukážkových skriptov, jeden napríklad pridáva prechody.

K tomu sa dajú zapnúť dve AI funkcie:

- Chat, ktorý sa pripojí k službe kompatibilnej s OpenAI alebo k modelu bežiacemu na vašom počítači cez llama.cpp. Vie si pozrieť projekt, hľadať v príručke a na fóre a robiť úpravy.
- Lokálny server MCP, cez ktorý môžu projekt čítať a meniť externé AI nástroje. Úpravy sa dajú vrátiť späť.

Poznámky k vydaniu uvádzajú, že všetky AI funkcie si musíte zapnúť sami. Bez nastavenia sa nič nespustí ani nikam nepripojí.

## Menšie zmeny, ktoré si všimnete

- Prehrávanie sa spúšťa plynulejšie a posúvanie po časovej osi je rýchlejšie, lebo sa pri ňom dekódujú len kľúčové snímky.
- Animácie sa dajú opakovať a jednoduché kľúčové snímky majú vlastné krivky priebehu.
- Pribudol filter na rozmazanie pohybom.
- Klávesy Delete a Backspace mažú klipy iba vtedy, keď je aktívna časová os.
- Knižnica FFmpeg, ktorá spracúva mediálne formáty, je vo verzii 9.1.

Vo Windowse stojí za pozornosť jedna oprava. Inštalátor už nemaže súbory, keď mu zadáte existujúci priečinok, ktorý so Shotcutom nesúvisí.

## Rovnakým smerom idú aj iní

Phoronix pripomína, že úplné spracovanie videa cez Vulkan nedávno pridal aj ďalší bezplatný editor OpenShot vo verzii 4.3.

## Čo to znamená pre vás

Alfa verzia je na testovanie. Nainštalujte ju, len ak chcete vyskúšať nový režim, projekty si zálohujte a platené zákazky v nej neotvárajte. Ak dnes používate režim OpenGL/Movit, skúste Vulkan už teraz na krátkom projekte. Overte, či v ňom nájdete svoje filtre a či export vyzerá rovnako.

Ak vám AI v editore prekáža, nemusíte nič vypínať. Chat je nečinný, kým nezadáte službu alebo nespustíte lokálny model.

Zdroje: [Poznámky k vydaniu Shotcut 27.1 alfa](https://github.com/mltframework/shotcut/releases/tag/v26.12.26), [Phoronix](https://www.phoronix.com/news/Shotcut-27.1-Alpha)
