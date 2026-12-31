---
title: "SLI má fungovať aj na kartách RTX 50, dve RTX 5090 sú tretie v rebríčku 3DMark"
description: "Dvojica RTX 5090 získala v teste Time Spy Extreme 40 160 bodov bez mostíka NVLink. Postup nie je zverejnený a výsledky z hier chýbajú."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, hardware]
date: 2026-12-31 07:30
image: /articles/rtx-5090-sli-unlocked/share-sk.jpg
---

Na kartách GeForce RTX 50 sa vraj podarilo sprevádzkovať SLI, starú technológiu Nvidie na spájanie grafických kariet. Tvrdí to účet Madness!, známy z komunity pretaktovania. Dve spolupracujúce karty RTX 5090 obsadili tretie miesto v jednom z rebríčkov 3DMark, informoval Wccftech 30. decembra 2026. Nvidia na týchto kartách SLI nepodporuje. Postup odomknutia sa na účte @madness727 na sieti X neobjavil.

## Výsledok

Použitý bol test 3DMark Time Spy Extreme, náročné syntetické meranie. V počítači boli dve vodou chladené karty Asus GeForce RTX 5090 a procesor Intel Core i9-14900K.

- **Celkové skóre:** 40 160
- **Grafické skóre:** 55 507
- **Skóre procesora:** 15 647

V čase vydania článku to stačilo na tretie miesto v sieni slávy tohto testu. Poradie v takýchto rebríčkoch sa mení s každým novým výsledkom.

## Prečo je to nezvyčajné

SLI umožňovalo rozdeliť vykresľovanie hry medzi dve alebo viac kariet GeForce. Novšie karty používali na rýchlu výmenu dát fyzický mostík NVLink. RTX 5090 naň nemá konektor, takže karty v tomto teste museli komunikovať bez neho.

Nvidia od technológie ustúpila už pred rokmi. V septembri 2020 oznámila, že po januári 2021 prestane vytvárať profily SLI pre svoje ovládače, o čom vtedy písal TechPowerUp. Podpora viacerých kariet odvtedy závisí od vývojárov jednotlivých hier.

## Čo test dokazuje

Time Spy dokáže využiť viac grafických kariet aj sám. Podľa dokumentácie jeho tvorcu, firmy UL, na ktorú odkazuje Wccftech, sa opiera o funkciu DirectX 12 s názvom Explicit Multi-Adapter. Karty sa striedajú a každá kreslí každú druhú snímku.

Dobré skóre preto neznamená, že by rýchlejšie bežali aj bežné hry. Podľa Madness! odomknutie funguje aj v testoch s DirectX 11. To by bolo zaujímavejšie, pretože staršie programy sa spoliehajú na ovládač. Ani toto tvrdenie však nikto nezávisle nepotvrdil.

## Prečo je to v hrách ťažšie

Wccftech uvádza viacero prekážok. Dnešné hry často zväčšujú obraz pomocou údajov z predchádzajúcich snímok. Ak sa pri kreslení striedajú dve karty, tieto údaje musia prechádzať medzi nimi a to stojí čas. Staré zostavy so SLI navyše trápilo mikrotrhanie, teda nerovnomerné odstupy medzi snímkami. Priemer vyzeral dobre, pohyb však plynulý nebol.

Druhá karta potrebuje aj miesto, chladenie a oveľa silnejší zdroj.

## Čo to znamená pre vás

Ide o rekordný pokus nadšenca a verejný nástroj ani návod k nemu neexistuje. Ak chcete rýchlejšie hry, kúpte si jednu výkonnejšiu kartu a s druhou nepočítajte. Iné je to pri renderovaní videa alebo práci s AI. Mnohé takéto programy už vedia použiť viac kariet samostatne a SLI na to nepotrebujú.

Zdroj: [Wccftech](https://wccftech.com/nvidia-sli-reportedly-unlocked-on-geforce-rtx-50-series-gpus-dual-rtx-5090s-secure-third-place-in-3dmark-hall-of-fame/), [TechPowerUp](https://www.techpowerup.com/272378/nvidia-will-stop-creating-sli-driver-profiles-after-january-2021?cp=1)
