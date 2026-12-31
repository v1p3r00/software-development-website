---
title: "NVIDIA zverejnila open source ovládač VA-API postavený na Vulkane"
description: "Projekt spája linuxové programy používajúce VA-API s Vulkan Video. Funguje s FFmpeg aj Chromiom a nie je viazaný len na karty NVIDIA."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-31 07:11
image: /articles/nvidia-va-api-vulkan-driver/share-sk.jpg
---

NVIDIA zverejnila open source ovládač, ktorý jej grafickým kartám pridáva podporu VA-API. Toto rozhranie používa veľa linuxových programov na prehrávanie a kódovanie videa grafickým čipom. Phoronix o tom informoval 30. decembra 2026 a uviedol, že kód sa objavil týždeň predtým bez oznámenia. Projekt funguje s nástrojom FFmpeg a s prehliadačom Chromium, na ktorom je postavený Chrome.

## Medzera, ktorá trvala roky

Keď video spracúva grafický čip, procesor má menej práce. Notebook sa menej zahrieva, dlhšie vydrží na batériu a video vo vysokom rozlíšení beží plynulejšie.

V Linuxe to otvorené ovládače iných grafických čipov ponúkajú cez VA-API. NVIDIA išla vlastnou cestou s rozhraniami VDPAU, NVENC a NVDEC a novšie s Vulkan Video. Program napísaný iba pre VA-API tak nedokázal využiť video hardvér karty NVIDIA.

Medzeru zaplnili dobrovoľníci projektom nvidia-vaapi-driver, ktorý prekladá volania VA-API pre NVDEC. Pomohol najmä používateľom Firefoxu. Komunitný ovládač je stále aktívny a jeho verzia 0.0.18 priniesla ďalšie opravy aj dekódovanie v prehliadačoch Chrome a Chromium.

## V čom je nový ovládač iný

Nový ovládač pochádza priamo od firmy NVIDIA a ide inou cestou. Volania VA-API prekladá na Vulkan Video, teda na video časť grafického štandardu Vulkan, ktorý nepatrí jednému výrobcovi.

Vďaka tomu nie je obmedzený na hardvér NVIDIA. Podľa Phoronixu by mohol fungovať aj s inými ovládačmi Vulkan, ktoré podporujú rozšírenia pre video. Jedna prekladová vrstva by tak mohla slúžiť grafickým čipom viacerých značiek.

Kód je v samostatnej vetve zbierky ukážok Vulkan Video, ktorú má NVIDIA na GitHube. Článok neuvádza podporované formáty videa, potrebnú verziu ovládača ani karty a neobsahuje merania rýchlosti. Nepíše ani o tom, či sa ovládač stane súčasťou bežného linuxového balíka NVIDIA.

## Na Vulkan prechádzajú aj programy

Niektorý softvér preklad úplne vynecháva. Firefox 153 [dostal v júli dekódovanie videa cez Vulkan pre karty NVIDIA](/sk/articles/firefox-vulkan-video-nvidia/), pri vydaní však bolo predvolene vypnuté. Nový ovládač má najväčší význam pre programy, ktoré poznajú iba VA-API a možno ich už nikto neprepíše.

## Čo to znamená pre vás

Ak používate Linux s kartou NVIDIA, nemusíte sa ponáhľať. Kód je zatiaľ určený vývojárom a testerom a musíte si ho zostaviť sami.

- **Na bežné prehrávanie videa** zostaňte pri komunitnom ovládači alebo pri voľbe Vulkan vo Firefoxe, kým distribúcie neponúknu nový ovládač ako balík.
- **Ak ho chcete vyskúšať,** použite náhradný počítač alebo samostatnú inštaláciu a porovnajte zaťaženie procesora s ovládačom a bez neho.
- **Ak vyvíjate softvér na prácu s videom,** projekt sa oplatí sledovať, pretože program s VA-API by mohol na kartách NVIDIA bežať bez osobitného kódu.

Zdroj: [Phoronix](https://www.phoronix.com/news/NVIDIA-VA-API-On-Vulkan), [Phoronix o komunitnom ovládači](https://phoronix.com/news/NVIDIA-VA-API-Driver-0.0.18)
