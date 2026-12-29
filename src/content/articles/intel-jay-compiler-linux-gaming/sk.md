---
title: "Nový kompilátor Jay od Intelu zrýchľuje v Linuxe hry aj lokálnu AI"
description: "Phoronix porovnal Jay so starším BRW na karte Battlemage a na notebooku s Panther Lake. Mesa 26.3 ho pri grafikách Xe2 a Xe3 zapína automaticky."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, linux, graphics, gaming]
date: 2026-12-29 07:10
image: /articles/intel-jay-compiler-linux-gaming/share-sk.jpg
---

Nový kompilátor shaderov Jay od Intelu prináša v Linuxe merateľné zrýchlenie hier, grafických testov aj lokálnej umelej inteligencie. Vyplýva to z porovnania, ktoré Phoronix zverejnil 27. decembra 2026. Michael Larabel v ňom skúša Jay proti staršiemu BRW na karte Arc Pro B70 a na notebooku s grafikou Panther Lake. Ak máte novšiu grafiku Intel a Mesu 26.3, Jay už používate, pretože je predvolený.

## Čo robí kompilátor shaderov

Hry a programy s umelou inteligenciou posielajú grafickému čipu malé programy, takzvané shadery. Ovládač ich musí preložiť do inštrukcií, ktorým čip rozumie. Lepší preklad znamená, že rovnaký hardvér dokončí rovnakú prácu skôr.

V Linuxe to má na starosti Mesa, súbor otvorených grafických ovládačov. BRW je v nej starší kompilátor Intelu. Jay sa vyvíja asi rok a prácu na ňom vedie Alyssa Rosenzweig, v Inteli od roku 2025.

Používajú ho oba súčasné ovládače Intelu v Mese, teda ANV pre Vulkan aj Iris pre OpenGL.

## Čo ukázali testy

V stolnom počítači bola karta Arc Pro B70 z generácie Battlemage so systémom CachyOS a Mesou 26.3. Medzi programami boli:

- hry ako Cyberpunk 2077, DiRT Rally 2.0 a HITMAN
- grafické testy ako 3DMark, GPUScore a GravityMark
- ParaView na zobrazovanie vedeckých dát
- AI softvér Lemonade s Llama.cpp cez Vulkan

Notebookom bol Framework Laptop 13 Pro s procesorom Core Ultra X9 388H a integrovanou grafikou Arc B390. V zverejnených výsledkoch, napríklad v GravityMark, DDraceNetwork, yquake2 a GPUScore, bol Jay vždy najrýchlejší. Larabel hodnotí jeho stav na grafikách Xe2 a novších ako celkom dobrý.

Presné hodnoty sú v grafoch, ktoré sa nám nepodarilo prečítať ako text, preto čísla pre jednotlivé hry neuvádzame. Pre orientáciu, v septembri Phoronix písal, že Jay je pri bežnej záťaži asi o 10% rýchlejší než BRW.

## Kratšie čakanie na shadery

Rýchlejší je aj samotný preklad. Podľa septembrového článku bol v teste Fossil čas kompilácie o 55% kratší než s BRW a o 66% kratší než s ovládačom Intelu pre Windows. V hrách to môže skrátiť obrazovky s prípravou shaderov, účinok sa však bude líšiť podľa titulu.

## Ktorému hardvéru to pomôže

Jay je predvolený pri grafikách Xe2 a Xe3. Patria sem karty Battlemage a grafiky v procesoroch Lunar Lake a Panther Lake. Podpora oveľa starších čipov až po generáciu Skylake sa spomína iba ako možnosť, prednosť má novší hardvér.

## Čo to znamená pre vás

Najprv si overte verziu Mesy. Potrebujete aspoň 26.3 a oplatí sa mať najnovšie opravné vydanie. [Mesa 26.3.3](/sk/articles/mesa-26-3-3-released/) odstránila viacero chýb na grafikách Intel, napríklad v hrách Crimson Desert a Dune: Awakening.

Ak hra po aktualizácii zobrazuje chybný obraz, môžete sa pri nej vrátiť k starému kompilátoru. Pre Vulkan nastavte premennú prostredia `anv_disable_jay=true` a hru spustite znova. Ak chyba zmizne, nahláste ju projektu Mesa s názvom hry a grafického čipu.

Zdroje: [Test Phoronix](https://www.phoronix.com/review/intel-jay-linux), [Phoronix o Panther Lake](https://www.phoronix.com/review/intel-jay-linux/6), [Phoronix, september 2026](https://www.phoronix.com/news/Mesa-26.3-Intel-Jay-Compiler)
