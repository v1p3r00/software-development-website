---
title: "macOS 27 beží na 128-jadrovej pracovnej stanici Arm s grafikou AMD"
description: "Jeff Geerling spúšťa macOS na stroji System76 Thelio Astra a predstavuje Windfall, ovládač Metal pre karty Radeon od Polaris po RDNA3."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Základná doska s komponentmi"
coverCredit: "Foto: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-správy, hardware, reverse-engineering]
date: 2026-12-25 07:26
image: /articles/arm-hackintosh-amd-metal-driver/share-sk.jpg
---

Vývojár a bloger Jeff Geerling natívne spúšťa macOS 27 na stroji System76 Thelio Astra. Ide o pracovnú stanicu Arm so 128-jadrovým procesorom Ampere Altra Max. Počítač zvláda aj grafickú akceleráciu na kartách AMD Radeon, a to vďaka novému ovládaču Metal s názvom Windfall. Projekt opisuje Geerlingov blog v príspevku z 24. decembra.

## Ovládač, ktorý Apple nikdy nevydal

Windfall je natívny ovládač Arm pre Metal, grafické a výpočtové rozhranie firmy Apple. Podľa Geerlinga vznikol takzvaným vibe codingom, teda prevažne s pomocou AI. Podporuje tri generácie hardvéru AMD, a to Polaris, RDNA2 a RDNA3. Testy s RDNA4 sú v pláne.

Ovládač spolupracuje s projektmi Pectin a Project Malum, ktoré [prinášajú macOS na Raspberry Pi 5](/sk/articles/macos-raspberry-pi-5-pectin/). Rovnaké karty sa tak dajú cez adaptér pripojiť aj k Raspberry Pi.

https://www.youtube.com/watch?v=0pWoH1fNruA

## Namerané výsledky

- Radeon RX 6700 XT v stroji Astra poráža M4 Pro vo výpočtovom teste Geekbench Metal.
- Radeon RX 580 pripojený k Raspberry Pi 5 generuje text s jazykovým modelom Llama 3.2 3B rýchlejšie než základný Mac mini s čipom M4.
- V teste HPL dosiahlo 126 jadier v systéme macOS 1,5 teraflopu. Všetkých 128 jadier v Linuxe dosiahlo 1,6 teraflopu. M3 Ultra meraný minulý rok mal 1,3 teraflopu.

Výsledky majú aj druhú stranu. M3 Ultra je pri spracovaní promptov rýchlejší než tieto karty a mierne vedie aj pri generovaní textu. M5 Ultra v teste chýba. Jedno jadro čipu Ampere je len o málo rýchlejšie než jadro v Raspberry Pi 5, takže stroj vyniká iba pri paralelných úlohách.

## 126 zo 128 jadier

Jadro XNU od Apple má napevno nastavený limit 64 jadier, preto ho bolo treba upraviť. Zatiaľ funguje 126 zo 128 jadier. Stanica má 512 GB pamäte a sloty PCIe 4.0 x16, z ktorých každý dosiahol 252 Gbps. Thunderbolt 5 pre porovnanie prenáša PCIe rýchlosťou 64 Gbps.

## Na bežné používanie to nie je

Zoznam výhrad je dlhý. Apple nič z toho nepodporuje a ochranu System Integrity Protection treba vypnúť. Apple TV, Správy a Apple Music zatiaľ nefungujú a Rosetta, ktorá spúšťa staršie programy pre Intel, funguje len čiastočne. Safari má grafické chyby a aplikácie sa spúšťajú pomaly. Odstraňovanie niekoľkých stoviek chýb vykresľovania trvalo týždeň, potom už väčšina aplikácií bežala.

## Na čo sa to môže hodiť

Geerling vidí praktické využitie v hardvérovo oddelených počítačoch s macOS na automatické zostavovanie a testovanie softvéru. Druhou možnosťou je experimentovanie s množstvom jadier Arm a liniek PCIe. Apple taký stroj už neponúka, odkedy nevyrába Mac Pro. Podľa príspevku je na tomto hardvéri Linux jednoduchší a pravdepodobne aj efektívnejší.

Zdroj: [Jeff Geerling](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/)
