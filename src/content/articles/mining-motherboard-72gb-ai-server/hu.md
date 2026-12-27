---
title: "Régi bányászalaplapból és hat Intel Arc B580-ból lett 72 GB-os helyi AI-szerver 1600 dollárért"
description: "A fejlesztő szerint a nyitott építésű gép 600 ezer e-mailt dolgozott fel, másodpercenként több mint 1600 tokennel. Független mérés nem készült."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, hardware, local-ai, intel-arc]
date: 2026-12-27 07:42
image: /articles/mining-motherboard-72gb-ai-server/share-hu.jpg
---

Egy fejlesztő régi kriptobányász alaplapból épített otthoni AI-szervert, 72 GB videomemóriával, nagyjából 1600 dollárért. A géppel 600 ezer e-mailt dolgozott fel úgy, hogy azok nem kerültek felhőszolgáltatóhoz, írta december 26-án a Wccftech. Az adatok a Crazy ML nevű fiók X-bejegyzéséből származnak.

## Mi van benne

Az alkatrészek hétköznapiak, egy részük több éves:

- ASRock H510 Pro BTC+ alaplap hat hosszú PCIe-foglalattal
- hat Intel Arc B580 videokártya, egyenként 12 GB memóriával
- Intel Core i5-11400T processzor
- 16 GB DDR4 memória
- Leadex III tápegység

Gépház nincs. Az alaplap egy fadeszkára van csavarozva, a kártyák nyitott tartókon ülnek.

A megoldás kulcsa az alaplap. Bányászathoz készült, ezért a foglalatai elég messze vannak egymástól hat teljes méretű kártyához. Egy szokásos alaplapra egy vagy kettő fér.

## Mire képes

A fejlesztő szerint a szerver másodpercenként több mint 1600 tokent állít elő. A token egy szövegdarab, általában egy szó vagy annak része. Ez sok párhuzamos kérés összesített adata, egyetlen beszélgetés ennél jóval lassabb lenne.

A háttérben futó munkákhoz ez jól illik. Az e-mailek feldolgozása tipikus példa, mert a modell éjszaka is válogathat, összefoglalhat vagy indexelhet több ezer üzenetet, és senki sem vár azonnali válaszra.

A Wccftech másodpercenkénti tokenre vetítve nagyjából 1 dolláros költséggel számol. Saját számításunk szerint egy gigabájt videomemória körülbelül 22 dollárba került.

## Mire figyelj

Minden eredmény a fejlesztőtől származik. A Wccftech nem végzett saját tesztet, és független mérést sem közölt.

A 72 GB ráadásul hat kártyán oszlik el. Egy nagy modellt fel kell osztani közöttük, és ezt a szoftvernek is tudnia kell. A cikk nem ír fogyasztásról, zajról és hőmérsékletről. Hat, éjjel-nappal dolgozó videokártya meglátszik a villanyszámlán.

Hasonló projekt korábban is volt. A Wccftech írt már egy 35 dolláros gépről is, amelyben kilenc GTX 1060 kártya és 54 GB videomemória van. A közös gondolat az, hogy a feleslegessé vált bányászgépek AI-modellek futtatására még jók.

## Mit jelent ez a vállalkozásodnak

A példa akkor hasznos, ha sok olyan szöveged van, amelyet nem akarsz sehová feltölteni, például ügyféllevelek, szerződések vagy hibajegyek. Ezek rendszerezése vagy összefoglalása olyan hardveren is megoldható, amely olcsóbb egy jó munkaállomásnál.

A fadeszkát azért ne vidd be az irodába. A szabadon lévő alkatrészek, a teljes gépre szóló garancia hiánya és az egyetlen építőtől való függés valódi költség. Első lépésnek elég egy próba egy videokártyával és néhány száz saját dokumentummal. Ha a válaszok minősége megfelel, kiszámolhatod, mennyi hardver kell a teljes feladathoz, és összevetheted egy felhőszolgáltatás árával.

Forrás: [Wccftech](https://wccftech.com/asrock-bitcoin-mining-motherboard-72gb-vram-local-ai-server-1600/)
