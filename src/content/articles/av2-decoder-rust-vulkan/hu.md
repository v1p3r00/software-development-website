---
title: "Rustban írt dekóder a videokártyát is befogja az AV2-videókhoz"
description: "A nyílt forráskódú AV2-Vulkan a fejlesztője szerint 1,5-2,1-szer olyan gyors, mint a dav2d, de a munka nagyobb részét egyelőre a processzor végzi."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, linux, open-source, video]
date: 2026-12-29 07:09
image: /articles/av2-decoder-rust-vulkan/share-hu.jpg
---

Új nyílt forráskódú projekt dekódolja az AV2 formátumú videókat a videokártya segítségével. Az AV2-Vulkan Rust nyelven készül, a grafikus chipet pedig Vulkan compute shadereken keresztül használja. A Phoronix 2026. december 28-án írt róla. A projekt saját mérései szerint 1,5-2,1-szer olyan gyors, mint a VideoLAN csak processzort használó dekódere, a dav2d.

## Miért kell szoftver az AV2-höz

Az AV2 a jogdíjmentes AV1 videóformátum utódja, a specifikáció 1.0-s változata 2026-ban készült el. A videokártyákban külön áramkörök dekódolják a régebbi formátumokat, ezek megtervezése és piacra kerülése viszont évekbe telik. A Phoronix szerint a natív, GPU-s AV2-dekódolásra még várni kell.

Addig szoftver végzi a munkát. A VideoLAN 2026 tavaszán tette közzé a dav2d-t, amely a csapat AV1-dekóderére, a dav1d-re épül. Utóbbiból [néhány napja jelent meg az 1.6-os verzió](/hu/articles/dav1d-1-6-released/). A kódolás oldalán pedig ott van az [SVT-AV2](/hu/articles/svt-av2-open-source-encoder/).

Az AV2-Vulkan a kettő közötti utat próbálja ki. A compute shaderek a grafikus chip általános célú részén futó kis programok. Nem kell hozzájuk külön videós áramkör, így elvben a már használt gépekre is elhozhatnak egy új formátumot.

## Mit tud most

A dekóder a videók mindkét alapvető képtípusát kezeli:

- **Kulcsképek**, amelyek a teljes képet tartalmazzák.
- **Köztes képek**, amelyek csak a többi képhez viszonyított változást írják le.

A munka nagyobb része egyelőre a processzoron fut. A fejlesztő szeretne ebből minél többet áttenni a grafikus chipre. A forráskód a GitHubon, a fer-marino fiókban érhető el, a megengedő BSD 2-Clause licenccel, tehát cégek a saját termékeikbe is beépíthetik.

## Hogyan olvasd a sebességadatokat

Az 1,5-2,1-szeres sebesség a fejlesztő saját eredménye, a Phoronix nem közölt hozzá külön tesztet. Az ilyen összevetés függ a processzortól, a videokártyától, a felbontástól és a tesztvideóktól is, ezért a te gépeden más lehet a különbség.

A vetélytárs is változik még. A dav2d közzétételekor a készítői további gyorsításokat terveztek x86, ARM és RISC-V processzorokra.

A sebesség mellett a fogyasztás is számít, főleg laptopon. A grafikus chipet használó dekódernek adatokat kell mozgatnia a gép két része között. Arról, hogy ez mennyi energiába kerül, a Phoronix cikke nem közöl adatot.

## Mit jelent ez neked

A mindennapi videónézéshez még nincs mit telepítened. AV2-es videóból kevés van, a projekt pedig korai, és fejlesztőknek szól. Ha videós szoftveren dolgozol vagy a Vulkannal ismerkedsz, a kód jó példa arra, hogyan osztható meg a dekódolás a processzor és a grafikus chip között.

Ha videokártyát vennél, ne a shaderes AV2-támogatás alapján dönts. Inkább azt nézd meg, hogy hardveresen dekódolja-e az AV1-et, mert ennek már most hasznát veszed.

Források: [Phoronix az AV2-Vulkanról](https://www.phoronix.com/news/AV2-Vulkan), [Phoronix a dav2d-ről](https://phoronix.com/news/dav2d-open-source-av2-decode)
