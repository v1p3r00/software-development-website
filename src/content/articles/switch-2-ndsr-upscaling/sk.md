---
title: "Datamining odhalil NDSR, vlastný neurónový upscaler Nintenda, ktorý na Switch 2 dopĺňa DLSS"
description: "Podľa OatmealDome beží NDSR na Tensor jadrách Switch 2 a v hre Xenoblade robí posledný krok do 4K, čím znižuje záťaž DLSS od NVIDIA."
cover: "/images/library/lib-gaming-handheld/cover.webp"
coverAlt: "Prenosná herná konzola s veľkým displejom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.jpg"
tags: [it-správy, hry, nintendo]
date: 2026-12-10 07:14
---

Nintendo vyvinulo pre Switch 2 vlastný upscaler založený na umelej inteligencii a niektoré jeho hry ho už používajú popri DLSS od NVIDIA. Technológia s názvom NDSR je opísaná v blogovom príspevku na stránke OatmealDome, známeho zdroja datamining zistení o softvéri pre Switch a Switch 2. O príspevku 9. decembra informoval Wccftech. Podľa zistení NDSR pomáha hrám ako Xenoblade Chronicles 3: Nintendo Switch 2 Edition dosiahnuť výstup v 4K, zatiaľ čo náročnejšia práca DLSS prebieha v nižšom rozlíšení.

## Čo NDSR robí

OatmealDome to opisuje priamo: "NDSR is a neural network-based spatial upscaler built for the Switch 2." Ide teda o priestorový upscaler postavený na neurónovej sieti, vytvorený pre Switch 2. Pracuje v dvoch krokoch. Najprv použije vyhladzovanie hrán SMAA, potom neurónová sieť zväčší obraz pevným násobkom, napríklad 1,5x alebo 2x. Podľa príspevku sieť akcelerujú Tensor jadrá v GPU konzoly Switch 2, teda rovnaký typ hardvéru, na ktorom beží DLSS.

Slovo priestorový je podstatné. NDSR pracuje len s aktuálnou snímkou a nepoužíva vektory pohybu ani dáta z predchádzajúcich snímok. To ho radí do inej kategórie než DLSS, ktoré je časovou technikou a detaily skladá z viacerých snímok. Wccftech NDSR prirovnáva skôr k AMD FSR 1 a ďalším jednosnímkovým upscalerom. Nie je teda súperom DLSS, ale jeho doplnkom.

Datamining odhalil tri varianty. Bežná verzia vyžaduje, aby výstup presne zodpovedal vstupu vynásobenému mierkou siete, takže obraz v 1440p so sieťou 1,5x dáva 4K. Variant označený VR, ktorý podľa príspevku nemá nič spoločné s virtuálnou realitou, pripúšťa nesúlad rozmerov a rozdiel dorovná bilineárnym škálovaním, voliteľne s doostrením a ditheringom. Variant VR Light dostane obraz a cieľové rozlíšenie a vyberie najmenšiu sieť, ktorá je rovnaká alebo väčšia než skutočný pomer. Prevod z 900p na 1440p, teda zhruba 1,6x, by použil sieť 1,714x a výsledok by potom prispôsobil.

## Ktoré hry ho používajú

Podľa zistení Mario Kart World použil NDSR, ale len vo fotografickom režime. Xenoblade Chronicles 3: Nintendo Switch 2 Edition ho kombinuje s DLSS a remake The Legend of Zelda: Ocarina of Time používa variant VR Light.

Príklad Xenoblade ukazuje logiku riešenia. Wccftech s odvolaním na Digital Foundry uvádza, že hra v doku vykresľuje v základnom rozlíšení 720p a v ručnom režime v 468p. Rekonštrukcia z takého nízkeho rozlíšenia až do 4K by bola pre prenosný čip náročná. DLSS preto robí časovú rekonštrukciu v strednom rozlíšení a posledný, lacnejší skok do 4K zabezpečí NDSR. Podľa Wccftech to pomáha hrám od Nintenda mieriť v doku na 4K pri 60 snímkach za sekundu.

Zapadá to do skorších zistení o upscalingu na konzole. Tom's Hardware v októbri 2025 informoval o záveroch Digital Foundry, podľa ktorých Switch 2 používa dve formy DLSS: plnší model na báze CNN s výstupom do 1080p a variant "DLSS Light" pre rozlíšenia nad 1080p, ktorý stojí zhruba polovicu času snímky. NDSR k tejto sade pridáva tretí nástroj, ktorý vytvorilo samotné Nintendo.

Wccftech tiež tvrdí, že vlastný upscaler dáva Nintendu poistku pre prípad, že by budúca konzola nepoužívala hardvér NVIDIA. Ide o výklad tohto webu, nie o vyjadrenie Nintenda.

## Čo to znamená pre vás

Pre majiteľov Switch 2 je NDSR jedným z dôvodov, prečo niektoré hry od Nintenda vyzerajú na 4K televízore ostrejšie, než by naznačovalo ich vnútorné rozlíšenie. Vysvetľuje aj to, prečo sa kvalita obrazu medzi hrami líši, keďže každá môže DLSS, NDSR a ďalšie metódy kombinovať inak. Keďže NDSR pracuje s jednou snímkou bez údajov o pohybe, dokáže len doostriť a zväčšiť to, čo vytvoril predchádzajúci krok. Jemné detaily musia stále pochádzať z DLSS alebo z vykresľovania samotnej hry.

Zdroj: [Wccftech](https://wccftech.com/nvidia-dlss-nintendo-switch-2-ndsr-upscaling-4k-60-fps/), [Tom's Hardware](https://www.tomshardware.com/video-games/nintendo/nintendo-switch-2-supports-two-different-types-of-nvidia-dlss-a-second-light-version-for-upscaling-beyond-1080p-along-with-the-standard-pc-like-cnn-model)
