---
title: "Teljes egészében MIT-licencű lett az AMD FastFlowLM 1.0.17-es verziója"
description: "A Ryzen AI laptopok NPU-ján nyelvi modelleket futtató eszköz megszabadult a vegyes licencektől, és 17 új modellt támogat, köztük a Gemma 4 26B-t."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Szervizeléshez szétszedett laptop"
coverCredit: "Fotó: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-hírek, open-source, ai, amd]
date: 2026-12-22 07:10
image: /articles/amd-fastflowlm-mit-license/share-hu.jpg
---

Teljes egészében MIT-licenc alá került az AMD FastFlowLM, a Ryzen AI processzorok NPU-ján nyelvi modelleket futtató program. A változás a december 21-én kiadott 1.0.17-es verzióval érkezett, írja a Phoronix. A kiadás 17 további modellt is támogat, köztük a Gemma 4 26B-t.

## Mire való a FastFlowLM

Az újabb Ryzen AI laptopchipekben van egy NPU, vagyis egy MI-számításokra szánt külön egység. A FastFlowLM olyan futtatókörnyezet, amellyel a nyelvi modellek ezen az egységen, a felhasználó saját gépén működnek. Egyetemi kutatásból nőtt ki, fejlesztői az idei nyáron csatlakoztak az AMD-hez. Augusztus óta a ROCm, az AMD GPU-s és MI-számításokhoz készült szoftvergyűjteményének része.

A Phoronix szerint idén a FastFlowLM tette használhatóvá Linux alatt a Ryzen AI chipek NPU-ját. A Lemonade AI szerver és újabban az Unsloth Desktop is ezt használja.

## Zárt részektől az MIT-ig egy hónap alatt

A projektet korábban is nyílt forráskódúnak nevezték, egyes részeit azonban csak lefordított fájlként adták közre. Ilyenek voltak a motor könyvtárai, az NPU-n futó kód és a modellsúlyokat kezelő összetevők.

Az első lépés december elején, az 1.0.15-ös verzióval jött. Egy december 4-i megjegyzés szerint „az FLM NPU háttérmoduljának terve mostantól teljesen nyílt forráskódú”. A hiányzó részek az flm-dev-kit mappába kerültek, fordítási útmutatóval. Michael Larabel, a Phoronix szerzője a kiadás átnézése közben talált rá a megjegyzésre, mert maga a bejelentés nem említette.

A licencek ezután is vegyesek maradtak, külön feltételek vonatkoztak a bináris fájlokra és a futtatókörnyezetre. Az 1.0.17 ezt szünteti meg, a teljes kódbázisra az MIT-licenc érvényes.

Egy zárt rész a projekten kívül megmaradt. Magának az NPU-nak a firmware-e továbbra is bináris fájl, amelyet a Linux-disztribúciók a linux-firmware csomagban szállítanak.

## Mi új még a kiadásban

Frissült az OGA-HIPEP nevű kísérleti összetevő, amely a GPU-t használja gyorsításra, és már a legújabb linuxos lehetőségeket is támogatja. Linuxra az 1.0.16-os verzióval került át.

## Mit jelent ez a vállalkozásodnak

Az MIT-licenc engedi az üzleti felhasználást, a módosítást és a zárt termékbe építést is. A fő feltétel az, hogy a szerzői jogi és licencszöveg a szoftver mellett maradjon. Ha helyben futó MI-funkciót építenél a saját programodba, már nem kell fájlonként eltérő feltételeket vizsgálnod.

Ha a modell a laptopon fut, a dokumentumokat nem kell felhőszolgáltatásba küldeni. Ez megkönnyítheti a bizalmas anyagok kezelését, de a jogosultságokra és az eszközön tárolt adatokra továbbra is figyelni kell.

Vásárlás vagy projektindítás előtt két dolgot ellenőrizz. A FastFlowLM a Ryzen AI chipek NPU-jára készült, más hardveren nem segít. A nyelvi modelleknek saját licencük van, ezekre a program MIT-licence nem vonatkozik. Sebességadatokat a Phoronix nem közöl az új verzióról, ezért a saját dokumentumaiddal végzett próba a legjobb alap a döntéshez.

Forrás: [Phoronix](https://www.phoronix.com/news/AMD-FastFlowLM-1.0.17), [Phoronix (2026-12-07)](https://www.phoronix.com/news/FastFlowLM-Fully-Open-Source)
