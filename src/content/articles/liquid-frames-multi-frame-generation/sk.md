---
title: "Liquid Frames sľubuje generovanie viacerých snímok na každej modernej GPU"
description: "Doplnok pre ReShade s názvom Liquid Frames chce priniesť generovanie snímok na karty NVIDIA, AMD aj Intel. Demo z Crysis je vonku, dátum vydania nie."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hry, grafika]
date: 2026-12-17 07:06
image: /articles/liquid-frames-multi-frame-generation/share-sk.jpg
---

Nový nástroj Liquid Frames chce priniesť generovanie viacerých snímok (multi frame generation) na všetky moderné grafické karty NVIDIA, AMD a Intel. Projekt beží ako doplnok pre ReShade, populárny nástroj na postprocessing, a jeho autor ukázal prvé herné demo v Crysis Remastered. Dátum vydania zatiaľ nie je známy. Podľa článku DSOGaming z pondelka 14. decembra zatiaľ neexistuje ani orientačný termín vydania.

Podľa GameGPU vystupuje vývojár pod pseudonymom LumeniteFX. Projekt je v aktívnom vývoji a na stránke vývojára je otvorená predregistrácia na skoré buildy.

## Čo Liquid Frames robí

Generovanie snímok vkladá medzi snímky vykreslené hrou ďalšie, takže pohyb pôsobí plynulejšie. NVIDIA DLSS Frame Generation a AMD FSR Frame Generation to robia priamo v podporovaných hrách. Nástroje ako Lossless Scaling uplatňujú podobný princíp takmer na akúkoľvek hru, za cenu istej straty kvality obrazu.

Liquid Frames ide druhou cestou, do hry sa však napája cez ReShade. Podľa DSOGaming podporuje 64-bitové hry s DirectX 10, 11 alebo 12, Vulkan alebo OpenGL. Vyžaduje Windows 11 a ReShade 6.8.0 s podporou doplnkov. Inštalácia podľa GameGPU spočíva v skopírovaní súborov do priečinka so spustiteľným súborom hry.

Nástroj ponúka tri režimy:

- Režimy Fixed a Fractional nastavujú konkrétne navýšenie snímkovej frekvencie.
- Režim Adaptive sa snaží držať snímkovú frekvenciu blízko zvoleného cieľa.

Podporuje displeje s pevnou obnovovacou frekvenciou so špeciálnym vyhladzovacím režimom, ako aj VRR, HDR, G-Sync a FreeSync. Na VRR displejoch zistí skutočný limit obnovovania panela a prispôsobí mu časovanie snímok. GameGPU dodáva, že nástroj obsahuje buffering, frame pacing a obmedzovač základnej snímkovej frekvencie a na generované snímky možno aplikovať aj iné shadery ReShade. Autor sľubuje škálovanie až 6x s minimálnou záťažou GPU.

## Demo v Crysis Remastered

Video ukazuje hranie Crysis Remastered v rozlíšení 3840x2160 s vysokými detailmi, SMAA 1TX a DLSS v režime Quality, bez ray tracingu. Podľa GameGPU Liquid Frames v troch situáciách približne zdvojnásobil snímkovú frekvenciu: z 25 na 50 fps, z 30 na 60 fps a zo 60 na 120 fps. Model grafickej karty nebol uvedený.

Vlastné merania tímu tvrdia, že Liquid Frames je výrazne rýchlejší ako Lossless Scaling a mieri na lepšiu kvalitu obrazu. GameGPU upozorňuje aj na praktickú výhodu: na rozdiel od Lossless Scaling netreba hru prepínať do okna bez okrajov. Ide o tvrdenia vývojára, ktoré zatiaľ nikto nezávisle neoveril.

## Opatrný pohľad

John Papadopoulos z DSOGaming testoval skoršie nástroje. V roku 2025 hodnotil LSFG 3.0 v Lossless Scaling ako slabší než DLSS 3 Frame Generation. NVIDIA Smooth Motion podľa neho dopadla lepšie ako AMD AFMF a mala menej artefaktov než Lossless Scaling, všetky však zaostávali za oficiálnym generovaním snímok priamo v hrách. Liquid Frames chce porovnať po vydaní.

Generovanie snímok navyše neznižuje vstupnú latenciu. Hra bežiaca na 25 fps môže vyzerať plynulejšie, ale reaguje stále ako pri 25 fps.

## Čo to znamená pre vás

Ak vaša grafická karta nepodporuje oficiálne generovanie viacerých snímok, Liquid Frames sa môže stať alternatívou k Lossless Scaling. Cena zatiaľ nebola oznámená. Kým nevyjde verejný build, nie je čo inštalovať. Počítajte s tým, že potrebujete Windows 11 a ReShade s podporou doplnkov a že hry s ochranou proti podvádzaniu nemusia doplnky ReShade akceptovať.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/liquid-frames-will-bring-multi-frame-gen-to-all-nvidia-amd-and-intel-gpus-promises-to-be-better-than-lowssless-scaling/), [GameGPU](https://en.gamegpu.com/news/igry/testirovanie-liquid-frames-v-crysis-remastered-prodemonstrirovalo-rost-s-25-do-50-fps)
