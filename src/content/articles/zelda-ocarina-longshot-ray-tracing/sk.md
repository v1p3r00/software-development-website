---
title: "Neoficiálny PC port remaku Zelda: Ocarina of Time dostal ray tracing osvetlenia a odrazov"
description: "Longshot 4.1.0, fanúšikovská PC rekompilácia remaku Ocarina of Time, pridáva ray tracing tieňov, globálneho osvetlenia a odrazov a množstvo opráv."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, modding, hry na pc, ray tracing]
date: 2026-12-13 07:16
image: /articles/zelda-ocarina-longshot-ray-tracing/share-sk.jpg
---

Longshot, neoficiálny PC port nedávneho remaku The Legend of Zelda: Ocarina of Time, teraz podporuje ray tracing pre okolité zatienenie, slnečné tiene, globálne osvetlenie a odrazy. Portál DSOGaming v piatok 11. decembra informoval, že verzia 4.1.0 projektu, ktorý udržiava MagicBeanDev, spája nové možnosti osvetlenia s dlhým zoznamom opráv stability. Wccftech v sobotu doplnil systémové požiadavky a podrobnosti o fungovaní portu.

## Ako Longshot funguje

Longshot je nástroj na statickú rekompiláciu, nie hotová verzia hry na stiahnutie. Podľa Wccftech nefunguje hneď po stiahnutí. Spúšťač zostaví PC verziu na počítači používateľa z „vlastnej kópie hry“. Projekt je forkom staršieho nástroja Hookshot od NotRexed, ktorý bol podľa Wccftech stiahnutý. Longshot je dostupný na vlastnom Git serveri MagicBeanDev.

Samotný remake získal štyri nominácie na The Game Awards 2026 a vyhral cenu za najlepšie umelecké spracovanie, pripomína Wccftech.

## Grafické možnosti

Okrem nových efektov ray tracingu Wccftech uvádza ray tracing tieňov lámp a svetla lampáša, NVIDIA DLSS 5, generovanie snímok DLSS cez NVIDIA Streamline, výber modelov FSR 4, Snapdragon GSR 2 a škálovač MAKO. K dispozícii je doostrenie, nastavenie volumetrickej hmly, vyhladzovanie hrán, režim celej obrazovky a limity snímkovej frekvencie od 30 do 240 fps. Port podporuje ultraširoké rozlíšenia aj pomer 4:3, natívne beží na Steam Decku a podporuje módy.

Ukážkové videá, ktoré Wccftech cituje, vznikli v rozlíšení 4K so zapnutým ray tracingom a dvojnásobným generovaním snímok na zostave s GeForce RTX 4090, Intel Core i9-13900K a 32 GB pamäte DDR5.

## Opravy vo verzii 4.1.0

Podľa DSOGaming aktualizácia odstraňuje pád pri vstupe do Lost Woods v dospelej časti hry. Chyba existovala od verzie 3.0.0 a spôsoboval ju chýbajúci uzamykací kód vo zvukovom systéme. Znižuje aj počet modrých obrazoviek na kartách AMD Radeon RX 400 a 500 a využíva menej videopamäte.

Testovací režim ray tracingu už nepadá v oblastiach Hyrule Field, Market a Kokiri Forest na GPU bez podpory opacity micromaps, čo zahŕňa všetky karty AMD na Linuxe. Hlasy a zvukové efekty po čase nestíchnu pri snímkovej frekvencii okolo 200 fps a viac. Shadery sa načítavajú rýchlejšie a opravený je V-Sync na Linuxe s kartami NVIDIA.

Ovládače v režime Xbox teraz fungujú vo Windows vrátane handheldu MSI Claw, opravený je posun gyroskopu a Steam Deck môže v hernom režime zostať na celej obrazovke. Zostavovanie je tiež tolerantnejšie: ak zlyhá sťahovanie DLSS, FSR 4 alebo XeSS, pokračuje s varovaním a škálovače sa dajú doplniť neskôr zo súboru ZIP.

## Systémové požiadavky

Wccftech uvádza tieto požiadavky:

- Systém: 64-bitový Windows 10 alebo 11, prípadne 64-bitový Linux s glibc 2.35 alebo novším
- Procesor: minimálne 4 jadrá s AVX2 (x86-64-v3), napríklad Ryzen 3 3100 alebo Core i3-10100. Odporúča sa 6 a viac jadier
- Grafika: minimálne Vulkan 1.3, napríklad GTX 1060 6 GB, GTX 1660 alebo Radeon RX 5500 XT. Odporúča sa karta s mesh shadermi, napríklad RTX 3060 alebo RX 6600 XT
- Videopamäť: minimálne 6 GB, odporúča sa 8 GB
- Operačná pamäť: minimálne 12 GB, odporúča sa 16 GB
- Úložisko: 10 GB voľného miesta navyše ku kópii hry, ideálne na SSD

Podľa Wccftech by moderi chceli pridať aj hru viacerých hráčov.

## Čo to znamená pre vás

Longshot je neoficiálny fanúšikovský projekt a funguje len s kópiou hry, ktorú si dodáte sami. Ak chcete vyskúšať režim s ray tracingom, overte, či vaša grafická karta spĺňa odporúčanú úroveň, pretože ray tracing a DLSS 5 pridávajú záťaž nad základné požiadavky. Najdôležitejšiu opravu dostávajú používatelia AMD na Linuxe, ktorým testovací režim ray tracingu doteraz padal na viacerých miestach.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/the-legend-of-zelda-ocarina-of-time-pc-remake-now-supports-ray-tracing-for-ambient-occlusion-sun-shadows-global-illumination-and-reflections/), [Wccftech](https://wccftech.com/zelda-ocarina-of-time-remake-pc-port-longshot-ray-tracing-dlss-5/)
