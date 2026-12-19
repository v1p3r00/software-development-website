---
title: "NVIDIA zverejnila zdrojový kód lesného dema s path tracingom a 60 miliónmi animovaných rastlín"
description: "Lesné demo RTX Mega Geometry vykresľuje 25 km² lesa pri viac ako 60 fps na RTX 4090 so 6 GB dát scény. Kód pre Vulkan a DirectX 12 je pod licenciou Apache 2.0."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, 3d-grafika, nvidia, vývoj hier]
date: 2026-12-19 07:16
image: /articles/nvidia-rtx-mega-geometry-forest-demo/share-sk.jpg
---

NVIDIA zverejnila zdrojový kód lesného dema s path tracingom, ktoré ukazuje, ako technológia RTX Mega Geometry zvláda viac ako 60 miliónov rastlín, z ktorých sa každá samostatne hýbe vo vetre. Podľa údajov NVIDIE, o ktorých 18. decembra 2026 informoval Wccftech, beží scéna s rozlohou 25 km² na karte GeForce RTX 4090 rýchlosťou viac ako 60 snímok za sekundu a prvky scény zaberajú približne 6 GB videopamäte. Kód je dostupný vo verziách pre Vulkan a DirectX 12 na GitHube pod licenciou Apache 2.0.

## Čo demo ukazuje

Hustá vegetácia patrí pri sledovaní lúčov a ciest k najťažším prípadom. Každý list a ihlica je geometria, voči ktorej treba lúče testovať, a keď sa rastliny hýbu vo vetre, dátové štruktúry urýchľujúce ray tracing sa musia aktualizovať v každej snímke. Pri plných detailoch by les v deme podľa NVIDIE potreboval zhruba 16 miliárd inštancií pre ray tracing.

Testovacia zostava spájala RTX 4090 s procesorom Intel Core i9-14900K. Demo interne vykresľuje v rozlíšení 2560 x 1440 a DLSS Ray Reconstruction obraz odšumuje a škáluje do 4K. Podľa NVIDIE zostáva snímková frekvencia nad 60 aj pri prepínaní kamery medzi detailnými zábermi a širokými pohľadmi na terén.

## Techniky v pozadí

Demo kombinuje niekoľko funkcií, ktoré NVIDIA zastrešuje názvom RTX Mega Geometry:

- Cluster Acceleration Structures (CLAS) umožňujú, aby úrovne detailov vegetácie zdieľali geometriu a nemuseli sa ukladať zvlášť.
- Opacity Micromaps (OMM) zachovávajú jemný tvar listov a ihličia bez toho, aby sa všetky detaily ukladali ako trojuholníky.
- Partitioned Top-Level Acceleration Structures (PTLAS) prestavujú iba animované časti scény. Podľa NVIDIE už samotné PTLAS skracujú čas snímky o 25 percent.
- Adaptívna teselácia terénu prispôsobuje detail povrchu polohe kamery.

NVIDIA uvádza, že opätovné použitie geometrie spolu s opacity micromaps znižuje pamäťové nároky úrovní detailov, inštancií a akceleračných štruktúr osemnásobne. V zverejnenom rozpise pamäte zaberajú textúry materiálov 1,39 GB a particionovaná akceleračná štruktúra najvyššej úrovne 1,01 GB.

Na spustenie dema NVIDIA odporúča kartu RTX generácie Ada Lovelace alebo novšej s aspoň 12 GB videopamäte.

## Prepojenie so The Witcher 4

Technológia nie je len laboratórnym experimentom. CD Projekt RED potvrdil, že tento prístup k vegetácii bude súčasťou hry The Witcher 4. Na GDC 2026 bežala skoršia verzia dema so stromami od CD Projekt RED v rozlíšení 4K rýchlosťou asi 80 fps na RTX 5090 a v 1440p rýchlosťou 58 fps na RTX 4070, v oboch prípadoch s DLSS Ray Reconstruction v režime Quality. O tejto verzii vtedy písali viaceré weby vrátane Wccftech a TweakTown.

Wccftech upozorňuje, že demo sa sústreďuje len na terén a vegetáciu. Plná hra s otvoreným svetom pridáva postavy, fyziku, umelú inteligenciu, streamovanie dát a mnoho ďalšej záťaže, takže tieto snímkové frekvencie sa nedajú priamo preniesť na hotový titul.

## Otvorený kód pre vývojárov

Nové vydanie je súčasťou kolekcie nvpro-samples od NVIDIE na GitHube, pre Vulkan pod názvom vk_forest_ray_tracing a pre DirectX 12 ako dx12_forest_ray_tracing. NVIDIA zverejnila aj technický opis vo svojom repozitári RTX whitepapers.

Licencia Apache 2.0 umožňuje vývojárom a tímom herných enginov kód študovať, upravovať a opätovne používať, a to aj v komerčných projektoch.

## Čo to znamená pre vašu firmu

Pre herné štúdiá a firmy pracujúce s vizualizáciou v reálnom čase, napríklad v architektúre, simuláciách alebo pri digitálnych dvojčatách vonkajšieho prostredia, ponúka demo funkčnú referenciu pre vegetáciu s path tracingom v pamäťovom rozpočte, ktorý zvládnu bežné výkonné grafické karty. Keďže kód je otvorený a dostupný pre obe hlavné grafické API na PC, tímy môžu techniky vyskúšať priamo a nemusia čakať, kým sa objavia v komerčných enginoch. Hardvérová požiadavka je stále séria RTX 40 alebo novšia, takže projekty pre starší hardvér alebo karty iných výrobcov potrebujú záložné riešenie.

Zdroj: [Wccftech](https://wccftech.com/nvidia-releases-rtx-mega-geometry-forest-demo-with-60-million-animated-plants-running-at-over-60-fps-on-an-rtx-4090-with-just-6-gb-of-vram/), [NVIDIA na GitHube (Vulkan)](https://github.com/nvpro-samples/vk_forest_ray_tracing), [NVIDIA na GitHube (DirectX 12)](https://github.com/nvpro-samples/dx12_forest_ray_tracing), [TweakTown](https://www.tweaktown.com/news/110865/witcher-4-rtx-mega-geometry-foliage-demo-runs-at-almost-60-fps-on-an-rtx-4070-and-80-fps-at-4k-on-a-rtx-5090/index.html)
