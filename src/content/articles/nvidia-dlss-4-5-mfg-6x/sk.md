---
title: "NVIDIA spúšťa DLSS 4.5 Dynamic Multi Frame Generation a režim 6X"
description: "Nový ovládač a aktualizácia NVIDIA App ich prinášajú na karty RTX 50."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hardvér, grafické karty, hry]
date: 2026-03-31 16:45
---

Nvidia vydala druhú časť DLSS 4.5, ktorá pre grafické karty GeForce RTX 50 prináša dynamické generovanie viacerých snímok (Dynamic Multi Frame Generation) a nové režimy generovania snímok 5x a 6x. Funkcie prišli 31. marca 2026 cez betaverziu aplikácie Nvidia App. DSOGaming ich v deň vydania vyskúšal v tucte hier.

## Čo robí Dynamic MFG

Generovanie viacerých snímok vytvára pomocou AI ďalšie snímky medzi tými, ktoré hra skutočne vykreslí. Doteraz si hráči volili pevný násobok. Dynamic Multi Frame Generation mení násobok za behu podľa maximálnej obnovovacej frekvencie monitora. Keď by snímková frekvencia prekročila to, čo displej dokáže zobraziť, DLSS násobok zníži, a keď sa hra spomalí, opäť ho zvýši. Nvidia funkciu navrhla pre rýchle monitory s frekvenciou 240 Hz a 360 Hz.

Nové režimy 5x a 6x posúvajú strop vyššie. V režime 6x je päť zo šiestich snímok na obrazovke generovaných, nie vykreslených.

## Ktoré karty a ako to zapnúť

Dynamic MFG a režimy 5x a 6x fungujú len na kartách RTX 50. V hrách, ktoré funkcie zatiaľ natívne nepodporujú, ich hráči môžu zapnúť cez nastavenia prepísania DLSS v aplikácii Nvidia App.

Nvidia v bete vydala aj nový model generovania snímok s názvom Preset B. Funguje s modelom DLSS 4.5 Super Resolution a používa ďalšie buffery rozhrania, aby obmedzil chyby v prvkoch na obrazovke, napríklad v zameriavacom kríži, ktorý pri generovaní snímok môže blikať. Preset B podporuje aj karty RTX 40.

## Obmedzenia

Generované snímky robia pohyb plynulejším, no hra vďaka nim nereaguje rýchlejšie. Tom's Hardware upozorňuje, že hra bežiaca pri 30 snímkach za sekundu pôsobí aj s násobkom 6x ako hra pri 30 snímkach, pretože na vstup reaguje len pri skutočných snímkach. Vysoká základná snímková frekvencia zostáva dôležitá, najmä v rýchlych strieľačkách. Nvidia Reflex 2 s technikou frame warp by mohol pomôcť s odozvou, no mešká a nemá dátum vydania.

## Pozadie

Nvidia ohlásila DLSS 4.5 na veľtrhu CES v januári 2026. Jeho generovanie viacerých snímok stojí na druhej generácii modelu DLSS transformer. Prvá časť s vylepšeným modelom Super Resolution vyšla začiatkom roka.

## Prečo na tom záleží

Monitory s vysokou obnovovacou frekvenciou sú čoraz bežnejšie a generovanie snímok je hlavným spôsobom, akým ich chce Nvidia naplniť bez výkonnejšieho hardvéru. Dynamic MFG uberá časť ručného ladenia, pretože hráči už nemusia pre každú hru hádať správny násobok. Či budú ďalšie generované snímky v praxi vyzerať dosť čisto, posúdia praktické testy, ako je ten od DSOGaming.
Písali o tom aj: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidia-dlss-4-5-dynamic-mfg-plus-5x-and-6x-framegen-modes-enter-beta-for-rtx-50-series-users-update-offers-greater-control-over-generated-frame-rates-and-more-headroom-for-high-refresh-rate-displays)

Zdroj: [DSOGaming](https://www.dsogaming.com/articles/weve-tried-nvidia-dlss-4-5-dynamic-mfg-and-multi-frame-gen-x6-across-a-dozen-games-here-are-our-thoughts/), 31. marca 2026
