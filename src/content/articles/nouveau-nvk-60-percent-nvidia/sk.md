---
title: "Otvorené ovládače NVIDIE na Linuxe dosahujú asi 60 % rýchlosti oficiálneho"
description: "Phoronix meral Nouveau a NVK na kartách RTX 4080 a RTX 5080. Cyberpunk 2077 beží polovičnou rýchlosťou a sledovanie lúčov nie je hotové."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, linux, graphics]
date: 2026-12-31 07:13
image: /articles/nouveau-nvk-60-percent-nvidia/share-sk.jpg
---

Ovládače s otvoreným kódom pre karty NVIDIA na Linuxe ponúkajú na konci roka 2026 približne 60 % výkonu vlastného ovládača NVIDIE. Vyplýva to z porovnania, ktoré Phoronix zverejnil 30. decembra 2026. Zakladateľ webu Michael Larabel v ňom testuje dve karty, GeForce RTX 4080 a novšiu GeForce RTX 5080.

V súhrne všetkých herných a grafických testov dosiahli otvorené ovládače na RTX 4080 asi 61 % oficiálnej rýchlosti a na RTX 5080 asi 59 %.

## Čo sa porovnávalo

Otvorená strana má viac častí. Nouveau pracuje v jadre Linuxu a riadi kartu. NVK z projektu Mesa obsluhuje grafické rozhranie Vulkan. Zink prevádza na Vulkan programy, ktoré používajú staršie OpenGL. V teste bol Linux 7.4 a Mesa 26.3.2.

Na druhej strane stál vlastný ovládač NVIDIE vo verzii 620.73.04, v čase testu najnovšej.

## Rozdiel závisí od hry

- **Batman: Arkham Knight:** 79 % oficiálnej rýchlosti na RTX 4080, 69 % na RTX 5080
- **DiRT Rally 2.0:** najviac 78 %
- **HITMAN 3:** 60 % na RTX 4080, 53 % na RTX 5080
- **Cyberpunk 2077:** približne polovica
- **GravityMark s Vulkanom:** približne polovica

Novšia karta dopadla vo viacerých prípadoch horšie. RTX 5080 patrí do generácie Blackwell a otvorené ovládače z nej využijú menej než zo staršej generácie Ada.

Text článku uvádza percentá, počty snímok sú iba v grafoch. Nedá sa z neho teda povedať, ktoré hry sú pohodlne hrateľné.

## Kde otvorené ovládače zlyhávajú

Okrem rýchlosti sú problémom aj chýbajúce funkcie. GravityMark vo verzii pre OpenGL s otvorenými ovládačmi spadol. Test Breaking Limit sa nespustil vôbec, a to ani s vypnutým sledovaním lúčov.

Sledovanie lúčov, ktoré počíta realistické svetlo a odrazy, nie je v NVK dokončené. Príslušný test vo Vulkane sa preto dal urobiť iba s ovládačom NVIDIE. Aj v predošlom [porovnaní grafických kariet na Linuxe](/sk/articles/linux-gpu-comparison-end-of-2026/) použil Phoronix pri kartách NVIDIA oficiálny ovládač.

## Nádeje na rok 2027

Na moderných kartách má Nouveau nahradiť nový ovládač jadra Nova, napísaný v Ruste. Podľa Larabela sa ešte len pripravuje a bežní používatelia ho zatiaľ nemôžu používať. Článok vyjadruje nádej, že v roku 2027 bude možnosťou pre nadšencov a hráčov a že NVK dostane dobrú podporu sledovania lúčov.

Samostatný projekt NVDRIVER vznikol z veľkej časti pomocou AI. Phoronix ho [testoval tiež v decembri](/sk/articles/nvdriver-ai-nvidia-kernel-driver/). Keďže s ním monitory zostali tmavé, v tomto porovnaní chýba.

## Čo to znamená pre vás

- **Ak hráte na karte NVIDIA,** zostaňte zatiaľ pri oficiálnom ovládači. Zaplatili ste za celú kartu a otvorené ovládače využijú o niečo viac než polovicu.
- **Na kancelársku prácu a prehliadanie webu** môžu otvorené ovládače stačiť. Najprv ich vyskúšajte v systéme spustenom z USB kľúča a overte monitory aj režim spánku.
- **Ak je pre vás dôležitý otvorený kód,** pred nákupom zvážte karty AMD alebo Intel. Ich bežné grafické ovládače pre Linux sú otvorené.
- **Udržiavajte aktuálne jadro a knižnicu Mesa,** ak používate Nouveau. Výsledky platia pre Linux 7.4 a Mesu 26.3, starší systém sa môže správať inak.

Zdroj: [Phoronix](https://www.phoronix.com/review/nvidia-nouveau-eoy2026), [Phoronix, s. 3](https://www.phoronix.com/review/nvidia-nouveau-eoy2026/3), [Phoronix, s. 5](https://www.phoronix.com/review/nvidia-nouveau-eoy2026/5)
