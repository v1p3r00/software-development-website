---
title: "DeaDBeeF 1.10.4 pridáva úpravu obalov a vrátenie rozloženia"
description: "Open-source prehrávač hudby prehrá aj HLS streamy cez ffmpeg a opäť sťahuje obaly z MusicBrainz."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, zvuk]
date: 2026-12-07 05:45
---

DeaDBeeF, ľahký open source hudobný prehrávač pre Linux, Windows a macOS, dosiahol verziu 1.10.4. Aktualizácia prináša nový editor obalov, krok späť a znova v návrhári rozloženia a prehrávanie sieťových streamov a HLS cez ffmpeg, informoval v decembri OMG! Ubuntu.

## Obaly albumov sa vracajú

V tomto vydaní dostali najviac pozornosti obaly albumov. Sťahovanie obalov z MusicBrainz, ktoré bolo vypnuté, opäť funguje. Nová karta Artwork v okne vlastností skladby umožňuje prezerať a spravovať vložené obrázky obalov vrátane viacerých obalov v jednom súbore pre značky FLAC, Ogg, Opus, APEv2 a MP4.

Používatelia si teraz môžu zvoliť, ako knižnica médií zobrazuje obaly: skryté, vedľa priečinkov, vedľa skladieb alebo pri oboch. Nový stĺpec playlistu môže zobrazovať obal každej skladby.

## Jednoduchší návrh rozloženia

DeaDBeeF je známy prispôsobiteľným rozhraním, ktoré si používatelia skladajú z panelov v režime návrhu. Verzia 1.10.4 do tohto režimu pridáva krok späť a znova, takže chybný krok už neznamená začínať odznova. Dve predvoľby rozloženia na jedno kliknutie v menu ponúkajú rýchly začiatok.

V rozhraní GTK3 majú vyhľadávacie polia tlačidlo na vymazanie a farby osciloskopu a spektrálneho analyzátora sa dajú upraviť.

## Pod kapotou

Cez ffmpeg teraz prehrávač prehrá sieťové streamy a HLS, streamovací formát, ktorý používa mnoho internetových rádií a video stránok. Ďalšie novinky zahŕňajú podporu 32-bitového ALAC, akcie doplnkov z príkazového riadka, predvoľbu -q4 pre kódovanie MP3 cez LAME, výstup DSD over PCM (DoP) v doplnku WavPack, nesynchronizované texty ako záložnú možnosť, čítanie a zápis značky ID3v2 TPE2 (interpret albumu), profil AAC vo vlastnostiach skladby a voľby taktu pre chiptune súbory SID.

Používatelia Macu dostanú efekty Liquid Glass, možnosť ťahať skladby do iných aplikácií a náhľad QuickLook medzerníkom.

Vydanie tiež opravuje viac ako 30 nahlásených chýb vrátane padajúceho doplnku pre zvukové CD, pretečení vyrovnávacej pamäte v spektrálnom analyzátore a zamŕzania rozhrania GTK.

## Ako ho získať

Inštalátory pre Windows, macOS a Linux sú na SourceForge. Balík DEB pre Ubuntu je dostupný pre x86-64 a Arm64 a mal by fungovať na Ubuntu 24.04 LTS a novších, ako aj na distribúciách založených na Ubuntu, napríklad Linux Mint.

Prečítajte si [oznámenie o vydaní](https://deadbeef.sourceforge.io/posts/deadbeef_1.10.4_is_out.html) alebo navštívte [stránku na stiahnutie](https://deadbeef.sourceforge.io/download.html).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/deadbeef-1104-update-album-artwork), 6. decembra 2026
