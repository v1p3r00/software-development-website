---
title: "Arm64-re is kiadta neurális textúratömörítő SDK-ját az Nvidia"
description: "Az Nvidia akár 85 százalékkal kisebb videomemória-használatot ígér, még az RTX Spark laptopok előtt."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, grafika, játékfejlesztés]
date: 2026-08-06 13:45
---

Az Nvidia kiadta az RTX Neural Texture Compression (NTC) SDK Arm64-es változatát. Az eszközkészlet eddig csak x86-os, Windows 11-es PC-kre volt elérhető a fejlesztőknek. A Wccftech 2026. augusztus 6-án számolt be a frissítésről, és összekötötte az RTX Sparkkal, az Nvidia Arm-alapú, Windows-laptopokba szánt egylapkás rendszerével, amely az év későbbi részében várható. Az Nvidia az első Windows 11 Arm64-es grafikus meghajtóját is kiadta.

## Mit csinál a neurális textúratömörítés

A textúrák, vagyis a 3D modellekre feszített képek a modern játékokban a videomemória nagy részét foglalják. Olyan blokktömörítési formátumokban tárolják őket, amelyeket a videokártyák évtizedek óta használnak. Az NTC ezeket anyagonként betanított kis neurális hálózatokkal váltja fel. Amikor a játéknak szüksége van egy textúrára, a GPU menet közben, az AI-hardverével dekódolja.

Az eredmény sokkal kisebb fájl. Az Nvidia szerint az NTC két további részletességi szintet, vagyis 16-szor több texelt tud tárolni nagyjából ugyanakkora helyen, mint a hagyományos tömörítés. Egy 2026 első felében tartott bemutatón az Nvidia a Wccftech szavaival lenyűgöző, 85 százalékos videomemória-megtakarítást mutatott. Az egyik megvalósítás anyagonként tanítja a tömörítést, akár 8192 x 8192 képpontos felbontásig. Egy kilenccsatornás 4K-s anyag tömörítése RTX 4090-en 1-15 percig tart.

## Miért fontos az Arm64

Az RTX Spark az Nvidia belépője a Windows on Arm laptopok piacára, Arm processzormagokat és RTX grafikus egységet ötvöz. A játékfejlesztőknek, akik támogatni akarják, Arm64-en futó eszközök és könyvtárak kellenek. Az NTC SDK átültetése egyike azoknak a lépéseknek, amelyekkel a fejlesztők mindkét architektúrán ugyanazt az eszközkészletet kapják. A forráskód és a minták az Nvidia RTXNTC tárolójában érhetők el a GitHubon.

A Wccftech egy iróniára is rámutatott. Az RTX Spark egységes memóriát használ, legfeljebb 128 GB LPDDR5X-et, amelyen a CPU és a GPU osztozik, így kevésbé szűkölködik videomemóriában, mint a tipikus gamer laptopok. Az NTC fő előnye ezért inkább a kevés VRAM-mal rendelkező asztali kártyáknál számíthat.

## Játékokban még nincs

Az NTC-t 2023-ban mutatták be először, de egyetlen játék sem használja még. A technológia egyelőre csak mintákban és bemutatókban létezik. Ahhoz, hogy számítson, a fejlesztőknek be kell építeniük a motorjaikba és a tartalomkészítési folyamataikba, a játékosoknak pedig olyan hardver kell, amely a képkockaszám rontása nélkül, elég gyorsan dekódolja a neurális textúrákat. Az Nvidia nem közölt képkockaszám-adatokat az NTC-ről Arm64-en.

## Mi jön most

Az RTX Spark laptopok 2026 későbbi részében érkeznek, az Nvidia pedig folyamatosan készíti fel szoftvereit a Windows on Armra. Hogy a neurális textúrák a játékok szokásos részévé válnak-e, azon múlik, átveszik-e a nagy játékmotorok, és támogatják-e más GPU-gyártók is.

Erről írt még a [TechPowerUp](https://www.techpowerup.com/351402/nvidia-neural-texture-compression-now-runs-on-rtx-spark).

Forrás: [Wccftech](https://wccftech.com/nvidia-rtx-neural-texture-compression-sdk-arm64/), 2026. augusztus 6.
