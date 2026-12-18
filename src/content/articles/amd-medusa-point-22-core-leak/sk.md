---
title: "Únik z Geekbench: 22-jadrové APU AMD Medusa Point so 192 MB L3 cache a Radeon 960M"
description: "Inžinierska vzorka Zen 6 čipu AMD Medusa Point dosiahla v Geekbench 6 3 105 bodov v jednom jadre a 21 277 vo viacerých, s 4 CU RDNA 4m Radeon 960M."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, hardvér, amd, procesory]
date: 2026-12-18 07:20
image: /articles/amd-medusa-point-22-core-leak/share-sk.jpg
---

V databáze Geekbench 6 sa objavila inžinierska vzorka špičkového procesora AMD Medusa Point s 22 jadrami, 44 vláknami a 192 MB L3 cache, informoval 17. decembra 2026 server Wccftech. Čip postavený na architektúre AMD Zen 6 je pravdepodobne prvým vrcholným modelom Medusa Point vo verejnom benchmarku. K jadrám procesora pridáva integrovanú grafiku Radeon 960M.

## Procesor

Záznam označuje vzorku ako "100-1000001709-21_N_QQ" a test prebehol vo Windows 11 Home. Základná frekvencia je 2,40 GHz a boost až 3,9 GHz, vzorka však počas testu dosiahla najviac 3,4 GHz. To je pri skorých inžinierskych vzorkách bežné.

Konfigurácia s 22 jadrami a 44 vláknami zodpovedá skorším správam, podľa ktorých môžu najvyššie modely Medusa Point Ryzen 9 ponúknuť až 22 jadier na jednom čipe. Wccftech poznamenáva, že rozloženie jadier zobrazené v Geekbench sa zdá nesprávne, takže presné rozdelenie typov jadier z tohto záznamu nevyplýva.

Podľa Wccftech je 192 MB L3 cache trojnásobok L3 v Ryzen AI Max+ Pro 495.

## Výsledky

Vzorka dosiahla:

- 3 105 bodov v teste jedného jadra,
- 21 277 bodov v teste viacerých jadier,
- 27 046 bodov v teste GPU OpenCL.

Pre porovnanie, mini PC GMKtec EVO X2 s Ryzen AI Max+ 395 pri 120 W získal vo viacjadrovom teste 20 968 bodov a Asus ProArt GR1X s Nvidia RTX Spark pri 140 W 19 895 bodov. V teste jedného jadra bol systém ProArt mierne vpredu s 3 113 bodmi. Wccftech upozorňuje, že ide o skoré výsledky, Geekbench sa pri vysokom počte jadier neškáluje dobre a porovnávané systémy boli testované za iných podmienok a s novšou verziou Geekbench.

## Radeon 960M

Integrovaná grafika je uvedená ako Radeon 960M so štyrmi výpočtovými jednotkami na architektúre RDNA 4m a frekvenciou 2 800 MHz. Jej názov zariadenia GFX115E zodpovedá záznamu v knižnici AMD HIP-RT.

So štyrmi výpočtovými jednotkami dosiahla 960M asi o 5 % viac bodov ako Radeon 780M s 12 jednotkami RDNA 3. Oproti Radeon 840M so štyrmi jednotkami RDNA 3.5 bola približne 2,1-krát rýchlejšia a oproti osemjednotkovej Radeon 860M asi 1,33-krát. Väčšie Radeon 880M a 890M stále vedú s 32 523 a 37 736 bodmi.

## Súvislosti

Medusa Point je plánovaná mobilná platforma AMD so Zen 6 pre notebooky. AMD zatiaľ neoznámila termín uvedenia ani oficiálne parametre. Samostatný väčší čip Medusa Halo by mal ponúknuť oveľa silnejšiu integrovanú grafiku.

## Čo to znamená pre vás

Ak si finálne čipy zachovajú tento počet jadier a cache, špičkové notebooky s Medusa Point by mohli dosiahnuť viacjadrový výkon dnešných systémov s Ryzen AI Max+ 395 pri 120 W. Štvorjednotková integrovaná grafika je oveľa menšia ako grafika v súčasných čipoch AMD Strix Halo, takže kto chce silnú integrovanú grafiku, bude pravdepodobne čakať na Medusa Halo. Všetky čísla pochádzajú z jedinej inžinierskej vzorky a do uvedenia sa môžu zmeniť.

Zdroj: [Wccftech](https://wccftech.com/amd-medusa-point-ryzen-apu-22-core-44-thread-192-mb-cache-radeon-960m-leak/)
