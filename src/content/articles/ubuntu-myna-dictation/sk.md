---
title: "Ubuntu testuje Myna, lokálny nástroj na prepis reči"
description: "Experimentálny diktovací nástroj prichádza ako Snapy pre jadro a modely a nastavenia z PPA."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, AI]
date: 2026-09-24 06:45
---

Canonical testuje Myna, experimentálny nástroj na prevod reči na text pre Ubuntu, ktorý spúšťa modely umelej inteligencie celkom v počítači používateľa. Diktovanie je dobrovoľné a nahraný zvuk nikdy neopustí zariadenie. OMG! Ubuntu nástroj vyskúšal a 24. septembra 2026 zverejnil postup inštalácie.

## Čo Myna robí

Myna umožňuje diktovať text do aplikácií pomocou klávesovej skratky. Budiace slovo, napríklad hey myna, zatiaľ podporované nie je. V Ubuntu 26.10 predinštalované rozšírenie GNOME Shell počas diktovania zobrazuje malý panel na obrazovke so štýlmi Default a Vumeter. V Ubuntu 24.04 LTS a 26.04 LTS stav ukazujú upozornenia na ploche. Prvá verzia cieli na GNOME vo Waylande, no Myna sa vyvíja ako technológia nezávislá od prostredia.

Podľa OMG! Ubuntu modely bežia úplne lokálne v zariadení a nahrané klipy ho neopúšťajú a ani sa v ňom neukladajú.

## Tri modely na výber

V Snap Store sú k dispozícii tri modely rozpoznávania reči: Whisper od OpenAI, Parakeet od Nvidie a FunASR od Alibaby. V teste OMG! Ubuntu bol Parakeet presnejší, kým Whisper pôsobil rýchlejšie, ale mýlil si rovnako znejúce slová. Parakeet podporuje 25 jazykov. Každý model potrebuje 1 až 2 GB voľného miesta na disku. Menšie varianty sú rýchlejšie na slabšom hardvéri, väčšie sú presnejšie.

## Ako to vyskúšať

Myna sa šíri cez PPA tímu Canonical Desktop Team a kanál edge v Snap Store. Postup je pridať `ppa:canonical-desktop-team/myna` a nainštalovať `myna-config`, zapnúť experimentálnych používateľských démonov príkazom `sudo snap set system experimental.user-daemons=true`, nainštalovať klienta príkazom `sudo snap install myna --edge` a potom model, napríklad `sudo snap install myna-parakeet --edge`.

OMG! Ubuntu upozorňuje, že Myna ešte nie je stabilná, takže kto ju skúša, nemá čakať bezchybnú prácu. Jednou zo známych chýb je, že diktovanie sa môže stratiť, ak zameranie opustí textové pole.

## Prečo je to dôležité

Diktovanie na linuxovom desktope dlho chýbalo v porovnaní s Windows a macOS, ktoré majú vstavaný hlasový vstup. Lokálne modely riešia obavy o súkromie spojené s cloudovými službami na diktovanie. Ak Myna dozreje, môže pomôcť aj ľuďom, ktorí ťažko píšu na klávesnici.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-myna-ai-install), 24. septembra 2026
