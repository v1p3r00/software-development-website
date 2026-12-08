---
title: "HandBrake 1.11 pridáva kodéry ProRes a DNxHR"
description: "Konvertor videa teraz zapisuje aj súbory MOV."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, kreatívne nástroje, video, open source]
date: 2026-03-09 04:45
---

Vyšiel HandBrake 1.11.0, prvé veľké vydanie slobodného a otvoreného nástroja na prevod videa v roku 2026, ktoré pridáva kodéry Apple ProRes a Avid DNxHR a výstup do MOV. OMG! Ubuntu o vydaní informoval 9. marca 2026. Aktualizácia prináša aj nový hardvérový kodér AV1 od AMD a lepšie možnosti archivácie.

## Prvýkrát strižné formáty

HandBrake sa dlho sústreďoval na kompresiu videa na sledovanie a zdieľanie s kodekmi ako H.264, H.265 a AV1. Verzia 1.11 pridáva dva kodéry „Production" určené na strih: Production ProRes a Production DNxHR. ProRes je prechodný kodek Apple, široko používaný vo Final Cut Pro a na profesionálnych kamerách, DNxHR je jeho obdoba od Avidu, bežná v pracovných postupoch Avid Media Composer a DaVinci Resolve.

Oba kodéry ponúkajú štandardné, vysokokvalitné a proxy predvoľby do rozlíšenia 4K. Proxy sú odľahčené kópie záberov, s ktorými strihači pracujú na pomalších počítačoch a pri finálnom exporte prepnú späť na súbory v plnej kvalite. Podpora ProRes pochádza z kodéra ProRes v knižnici libavcodec z FFmpeg.

Oba formáty sa dajú zapisovať do kontajnera MOV, ktorý HandBrake v tomto vydaní podporuje prvýkrát.

## Hardvérové AV1 na AMD

Nový 10-bitový kodér AMD VCN AV1 s predvoľbou pre 4K je určený pre grafické karty AMD Radeon série 9000 a novšie. Spustiť ho dokáže aj séria 7000, podľa poznámok k vydaniu však môžu byť pre hardvérové obmedzenie rozmery výstupu nesprávne.

## Lepšia archivácia

Predvoľby Preservation založené na bezstratovom kodeku FFV1 dostávajú zvuk FLAC (bezstratovo komprimovaný) a PCM (nekomprimovaný). Video FFV1 sa teraz dá uložiť okrem MKV aj do MP4.

## Zmeny pre Linux

- verzia Flatpak teraz dokáže otvoriť hotové súbory v predvolených aplikáciách cez portály sandboxu, takže otvorenie súboru vo VLC už potichu nezlyhá
- súhrnná stránka má tlačidlá na prechádzanie snímok náhľadu
- lepšie zobrazenie veľkosti súborov
- oprava kontroly miesta na disku
- nastavenie jazyka rozhrania nezávisle od jazyka systému

## Ďalšie zmeny

HandBrake 1.11 aktualizuje knižnice na FFmpeg 8.0.1, libdav1d 1.5.3 a SVT-AV1 4.0.1. Na Windows prechádza z .NET 8 na .NET Desktop Runtime 10.0.x, takže ak sa HandBrake po aktualizácii nespustí, pravdepodobnou príčinou je chýbajúci runtime. Na macOS prichádzajú rôzne opravy, zvuky upozornení, keď je HandBrake v popredí, a názvy súborov vo fronte sa teraz skracujú v strede.

## Inštalácia na Ubuntu

OMG! Ubuntu odporúča oficiálny Flatpak z Flathubu, ktorý sa aktualizuje automaticky, hoci nové verzie môžu prísť s niekoľkodňovým oneskorením. Web neodporúča neoficiálny snap v App Center Ubuntu, ktorý nebol aktualizovaný od roku 2019.

## Prečo je to dôležité

Vďaka podpore ProRes a DNxHR dokáže HandBrake pripraviť zábery aj na strih, nielen na sledovanie, čo z bezplatného nástroja robí užitočnejší pomocník pre strihačov na Linuxe a Windows, ktorí tieto formáty potrebujú bez plateného softvéru.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/handbrake-update-prores-encoding), 9. marca 2026
