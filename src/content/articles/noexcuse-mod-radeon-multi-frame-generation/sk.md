---
title: "Bezplatný mod NoExcuse prináša na Radeony RX 6000, 7000 a 9000 až šesťnásobné generovanie snímok"
description: "Mod sprístupňuje generovanie snímok AMD založené na strojovom učení aj na starších Radeonoch. Zverejnené výsledky zatiaľ nikto nezávisle neoveril."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, hardware, gpu, modding]
date: 2026-12-23 07:21
image: /articles/noexcuse-mod-radeon-multi-frame-generation/share-sk.jpg
---

Bezplatný mod NoExcuse-FG pridáva grafickým kartám AMD Radeon RX 6000, RX 7000 a RX 9000 viacnásobné generovanie snímok. Na Reddite ho predstavil účet umutcancill, podľa webu Wccftech z 21. decembra ide o študentský projekt. Samotné AMD takúto funkciu pre svoje karty zatiaľ nevydalo.

## Čo mod robí

Generovanie snímok vkladá vypočítané obrázky medzi snímky, ktoré hra naozaj vykreslí. Pohyb potom vyzerá plynulejšie. Verziu založenú na strojovom učení ponúka AMD oficiálne iba pre rad RX 9000. Starším kartám zostáva FSR 3, ktoré pracuje bez neurónovej siete.

NoExcuse-FG prináša AMD FSR Frame Generation vo verzii 4.0.2 na tri generácie kariet. Funguje v kompatibilných hrách s DirectX 12 a nepotrebuje OptiScaler, na ktorom stojí mnoho podobných modov. Na výber sú:

- pevný násobok 2x, 3x, 4x, 5x alebo 6x
- automatický režim, ktorý násobok prispôsobuje obnovovacej frekvencii monitora

Mod podporuje HDR, premenlivú obnovovaciu frekvenciu aj AMD Anti-Lag 2.

## Výsledky od autora modu

Testy prebehli v hre Crimson Desert v rozlíšení 1440p na karte Radeon RX 7800 XT so škálovaním FSR 4 v režime Quality:

- 2x: 133,2 snímky za sekundu
- 4x: 223,5 snímky za sekundu
- 5x: 281,5 snímky za sekundu
- 6x: 287,4 snímky za sekundu

Nezávisle ich zatiaľ nikto neoveril. Čísla ukazujú aj cenu vysokého násobku. Podľa nášho výpočtu hra pri 2x sama vykreslí asi 67 snímok za sekundu, pri 6x už len približne 48. Generované snímky zlepšia plynulosť obrazu, hra však nereaguje rýchlejšie na myš ani ovládač. Prechod z 5x na 6x pridá iba šesť snímok za sekundu.

## Druhý mod na škálovanie obrazu

Z rovnakej dielne pochádza aj NoExcuse-SR, ktorý prináša škálovanie FSR 4.1.2 na rady RX 6000 a RX 7000. Jeden režim sa zameriava na lepší obraz, druhý na vyššiu rýchlosť. Rýchlejší režim podľa zverejnených údajov skracuje čas škálovania na RX 7800 XT o 38,3 % pri 1440p a o 40,9 % pri 4K.

Wccftech zdôrazňuje, že ide o meranie samotného škálovania a hry sa o toľko nezrýchlia. Na skutočnej karte RX 6000 tento mod ešte nikto netestoval.

## Čo chystá AMD

Existujú náznaky, že AMD pracuje na vlastnom riešení. PC Guide v júli písal o snímke obrazovky z čínskeho fóra Chiphell, na ktorej bolo v súvislosti s ovládačmi AMD vidieť osemnásobné nastavenie. Informácia nie je potvrdená a nič v nej nenaznačovalo podporu kariet RX 6000 alebo RX 7000. Oficiálne škálovanie FSR 4.1 má podľa PC Guide prísť na rad RX 6000 začiatkom roka 2027. NVIDIA už s DLSS 4.5 ponúka až šesťnásobné generovanie.

## Čo to znamená pre vás

Ak máte starší Radeon a chcete experimentovať, začnite s 2x v hre pre jedného hráča. Vyšší násobok si zvoľte len vtedy, ak hra beží plynule aj bez neho. Pri nízkom základnom počte snímok je ovládanie pomalé a v obraze vidno chyby.

Do hier pre viacerých hráčov s ochranou proti podvádzaniu mody neinštalujte. Neodporúča to ani Wccftech a za zmenené súbory hry vám môžu zablokovať účet. NoExcuse Launcher sťahujte len z autorskej stránky na GitHube. Dokáže mody aj odstrániť.

Zdroje: [Wccftech](https://wccftech.com/amd-fsr-4-mod-brings-up-to-6x-multi-frame-generation-to-radeon-rx-6000-rx-7000-rx-9000-gpus-no-optiscaler-required/), [PC Guide](https://www.pcguide.com/news/amd-looks-ready-to-upgrade-fsr-with-8x-multi-frame-generation-and-more-to-take-on-nvidias-dlss-4-5/)
