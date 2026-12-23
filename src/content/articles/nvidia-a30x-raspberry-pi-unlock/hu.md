---
title: "Egy 5 dolláros Raspberry Pi Picóval duplázták meg az NVIDIA A30X magjainak számát"
description: "Greg Sky 7168 CUDA magot tett elérhetővé egy NVIDIA A30X kártyán, többet, mint amennyi az A100-ban van. A 230 wattos keret viszont visszafogja."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi panel felülről"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-hírek, hardware, gpu]
date: 2026-12-23 07:22
image: /articles/nvidia-a30x-raspberry-pi-unlock/share-hu.jpg
---

Egy Greg Sky néven ismert hardvermódosító 3584-ről 7168-ra növelte egy NVIDIA A30X adatközponti kártya aktív CUDA magjainak számát. Az eszköz egy Raspberry Pi Pico 2 volt, egy 5 dolláros mikrovezérlő-lap. Sky az X-en tette közzé az eredményt, a Wccftech december 21-én írt róla.

## Mit sikerült feloldani

Az A30X egyetlen kártyán egyesít egy Ampere generációs NVIDIA GPU-t és egy BlueField-2 hálózati processzort. A GPU a GA100 chipre épül, amely a drágább A100-ban is megtalálható. Az NVIDIA a gyárban letiltja a chip egy részét, így készülnek belőle a különböző modellek.

A módosított kártya adatai:

- 56 helyett 112 aktív streaming multiprocesszor
- 3584 helyett 7168 CUDA mag
- négy helyett öt hardveres videódekóder

A hagyományos A100-ban 6912 CUDA mag van, tehát a módosított kártya ezen a téren megelőzi. A teljes GA100 chip 8192 magot tartalmaz.

## A mért teljesítmény

Sky tesztjeiben a kártya 16,2 TFLOPS-ot ért el FP32 számításokban. Az A30X hivatalos értéke 10,3 TFLOPS, a növekedés tehát körülbelül 57 százalék. Az MI-feladatoknál gyakori FP16 formátumban a Tensor magok 147,6 TFLOPS-ot értek el. Egy 60 másodperces FP16-os terheléses teszt átlaga 130,5 TFLOPS lett. Sky sem javíthatatlan memóriahibát, sem illesztőprogram-hibát nem tapasztalt.

A kétszer annyi mag nem hozott kétszeres teljesítményt. A Wccftech szerint a 230 wattos fogyasztási keret miatt az új magok nem tudják kihasználni a képességeiket, ráadásul ezen a kereten a GPU a hálózati processzorral osztozik. Olyan összehasonlítás még nem jelent meg, amely ugyanazt a kártyát azonos körülmények között mérte volna a módosítás előtt és után.

## A módszer nem nyilvános

Sky nem árulta el a pontos eljárást. A Wccftech ahhoz hasonló technikára gyanakszik, amelyet korábban a kriptobányászatra készült CMP 170HX kártyán használtak, de ezt semmi sem erősíti meg.

Az a korábbi eset novemberben vált ismertté. A Tom's Hardware szerint egy Kate nevű kutató pontosan időzített feszültségingadozással szerzett írási jogot a chip biztosítékaihoz, amelyek meghatározzák, mely részei aktívak. A kipróbált kártyák közül kilencen 80 GB, egyen 64 GB memória működött. Kate értesítette az NVIDIA-t a gyengeségről. A lap szerint a cég a már eladott kártyákkal nem sokat tehet, a biztosítékok átírása pedig végleges.

## Nem minden kártyán működik

A chipgyártók gyakran azért tiltanak le egységeket, mert azok hibásak. A Wccftech ezért arra figyelmeztet, hogy egy másik A30X nem biztos, hogy ugyanezt az eredményt adja. A visszakapcsolt hibás egység téves számítást vagy összeomlást okozhat.

## Mit jelent ez a vállalkozásodnak

Ilyen módosításra ne építs céges hardvert. A módszer nem nyilvános, az eredmény kártyánként eltér, és az átalakított kártyánál garanciára sem érdemes számítani. Egy cégnél egy hibás számítás általában többe kerül, mint egy megfelelő kártya vagy a bérelt felhőkapacitás.

Használt gyorsítókártya vásárlásakor viszont számít ez a hír. Egy módosított kártya több magot vagy memóriát mutathat, mint amennyi az adott modellben eredetileg volt. Kérd el az eladótól a pontos típust és a sorozatszámot, vesd össze az adatokat az NVIDIA adatlapjával, és fizetés előtt futtass hosszú terheléses tesztet.

Források: [Wccftech](https://wccftech.com/modder-uses-5-raspberry-pi-to-double-nvidia-a30x-gpus-cuda-core-count-to-7168-unlocking-more-cores-than-an-a100/), [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/techie-turns-usd2-500-cmp-170hx-8gb-mining-card-into-a-full-fat-a100-80gb-with-voltage-glitching-carefully-blowing-onboard-fuses-to-unlock-entire-vram-and-shader-modules)
