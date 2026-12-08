---
title: "Open-source NV UEFI Unlocker zvyšuje AI výkon kariet GeForce RTX"
description: "Nástroj používateľa physicsdolphin z GitHubu odomyká Tensor jadrá na RTX 20, 30 a 40 bez prepisovania VBIOS."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hardvér, grafika, reverzné inžinierstvo]
date: 2026-10-31 17:15
---

Nový open-source nástroj NV UEFI Unlocker sľubuje zvýšiť výkon grafických kariet Nvidia GeForce RTX série 20, 30 a 40 pri výpočtoch AI až o 75 % tým, že odomkne priepustnosť jadier Tensor, ktorú Nvidia na spotrebiteľských kartách obmedzuje. Nástroj pochádza od používateľa GitHubu s prezývkou physicsdolphin a web Wccftech o ňom informoval 31. októbra 2026 v článku s podpisom Sebastian Castellanos.

## Ako funguje

Nástroj beží ako aplikácia UEFI ešte pred spustením operačného systému. Zmení správanie GPU predtým, ako sa inicializuje ovládač Nvidia, a potom vráti riadenie systému. Neprepisuje VBIOS karty a neupravuje ovládače Nvidia. Podľa Wccftech je odomknutie dočasné a po úplnom vypnutí napájania zmizne.

Keďže pracuje pod úrovňou operačného systému, rovnaký postup sa dá použiť s Windows, Linuxom aj ďalšími systémami, ktoré štartujú cez UEFI. Projekt nadväzuje na starší projekt odomknutia GPU od používateľa GitHubu s prezývkou Zagitta, o ktorom Wccftech už písal.

## Čísla

Prvé výsledky, ktoré uvádza Wccftech, pochádzajú od používateľov:

- RTX 2070 sa zrýchlila z približne 36 TFLOPS na zhruba 60 až 63 TFLOPS pri násobení matíc s akumuláciou FP32, teda o 67 až 75 %.
- RTX 4060 Laptop GPU sa zrýchlila z 29,89 na 49,33 TFLOPS pri výpočtoch FP16, teda o 65 %.

Ide o syntetické údaje o priepustnosti. Skutočné zrýchlenie v AI aplikáciách závisí od úlohy, priepustnosti pamäte a limitov napájania a môže byť oveľa menšie. Wccftech dodáva, že neexistuje presvedčivý dôkaz, že úpravy zlepšujú výkon v hrách alebo DLSS.

## Ktoré karty fungujú

Podľa zoznamu kompatibility projektu sú podporované karty RTX série 20, 30 a 40, hoci niektoré modely ešte majú problémy. Séria GTX 16 je experimentálna a séria RTX 50 nie je podporovaná. Nepodporované sú ani Pascal a staršie generácie.

## Čo je potrebné

Používatelia si pripravia bootovací USB disk s aplikáciou UEFI a potrebnými súbormi firmvéru a počítač z neho spustia. Secure Boot musí byť vypnutý alebo nastavený tak, aby aplikácii EFI dôveroval. Majitelia série RTX 20 musia najprv zapnúť potrebný režim firmvéru GSP.

## Riziká

Projekt je experimentálny a úspech nie je zaručený na každej karte ani v každom systéme. Spúšťanie nepodpísaného nízkoúrovňového kódu pred načítaním operačného systému znamená aj vypnutie alebo úpravu Secure Boot, čo oslabuje jednu vrstvu ochrany proti malvéru útočiacemu pri štarte. Nástroje, ktoré menia fungovanie GPU, môžu ovplyvniť aj záruku a stabilitu.

Pre tých, ktorí spúšťajú lokálne AI modely na starších kartách GeForce, môže byť prínos veľký a zmena po úplnom vypnutí zmizne. Čísla sú však prvé a pochádzajú od malej skupiny používateľov, takže kto to skúša, mal by to brať ako experiment, nie ako vylepšenie.

Písali o tom aj [NV UEFI Unlocker na GitHube](https://github.com/physicsdolphin/nv-uefi-unlocker).

Zdroj: [Wccftech](https://wccftech.com/new-nvidia-uefi-gpu-unlocker-brings-up-to-75-higher-ai-compute-performance-to-rtx-20-30-40-series-gpus-on-windows/), 31. októbra 2026
