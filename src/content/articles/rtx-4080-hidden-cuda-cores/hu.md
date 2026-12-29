---
title: "256 letiltott CUDA-magot kapcsolt be egy RTX 4080-on egy redditező"
description: "A beszámoló szerint 9728 helyett 9984 mag működik a kártyán, módosított VBIOS nélkül. Ez 2,6% többlet, és az Nvidia nem támogatja az ilyen módosítást."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardware, graphics, reverse-engineering]
date: 2026-12-29 07:14
image: /articles/rtx-4080-hidden-cuda-cores/share-hu.jpg
---

Egy itscrss nevű Reddit-felhasználó azt állítja, hogy 256 gyárilag letiltott CUDA-magot kapcsolt be egy Nvidia GeForce RTX 4080-on. A kártya így 9728 helyett 9984 magot mutat, írta a Wccftech 2026. december 28-án. A beszámoló szerint ehhez nem kellett módosítani a VBIOS-t, vagyis a kártyán tárolt firmware-t. Nem hivatalos kísérletről van szó, és független megerősítést nem találtunk rá.

## Miért vannak letiltott magok egy kártyán

A grafikus chipek nagyok, és gyártás közben gyakran lesz hibás egy-egy részük. A gyártók ezért néhány blokkot kikapcsolnak, és a chipet olcsóbb modellként adják el. Előfordul, hogy a letiltott blokk hibátlan, és csak azért nem működik, hogy az azonos nevű kártyák egyformán teljesítsenek.

Az Nvidia Streaming Multiprocessor, röviden SM nevű egységekbe rendezi a magokat. Az RTX 40-es sorozatban egy SM 128 CUDA-magból áll, két plusz egység tehát 256 magot jelent.

## A számok

- **Gyári RTX 4080:** 76 SM, 9728 mag
- **Módosított kártya:** 78 SM, 9984 mag
- **RTX 4080 Super:** 80 SM, 10 240 mag

A többlet 2,6%. Játék közben ezt a legjobb esetben is alig vennéd észre, mert a sebesség a memóriától, az órajeltől és a fogyasztási kerettől is függ. Játékokban mért eredményt nem találtunk a beszámolóban.

## Nem minden blokk hozható vissza

A felhasználó szerint más, letiltott egységekkel szállított RTX 40-es kártyákon is bekapcsolható lehet kettő, ha nincs valódi hibájuk. Vannak azonban világos korlátok:

- Ha egy teljes Graphics Processing Cluster ki van kapcsolva, annak az egységei nem menthetők meg.
- Az RTX 4080-on további két egységet egy olyan megoldás zár le, amelyet a Wccftech OPT néven említ. Ezt jelenleg nem lehet megkerülni.

Az RTX 4090-en egy hasonló próbálkozás 512 magot adhatna. Ezt még nem tesztelték, így egyelőre csak elmélet.

## Hasonló kísérletek sora

Nem ez az első próbálkozás, hogy többet hozzanak ki a régebbi GeForce kártyákból. Októberben az [NV UEFI Unlockerről](/hu/articles/nv-uefi-unlocker-rtx-tensor/) írtunk, amely az RTX 20-as, 30-as és 40-es kártyák AI-számítási teljesítményét növeli. Az a program egy számítási korlátozást old fel. A mostani kísérlet fizikai egységeket kapcsol be, ez más dolog.

## A kockázatok

Lehet, hogy egy egységet jó okkal kapcsoltak ki. Ha hibás, összeomlást, képhibát vagy rossz számítási eredményt okozhat, és az utóbbit könnyű nem észrevenni. A plusz egységek többet is fogyasztanak. Az Nvidia nem támogatja az ilyen módosítást, és a garanciát is érintheti. A Wccftech cikkében nincs Nvidia-nyilatkozat.

## Mit jelent ez neked

Ha játszol vagy dolgozol az RTX 4080-nal, hagyd úgy, ahogy van. A 2,6% nem ér meg egy instabil gépet. Egy játék beállításain finomítani többet hoz, és pillanatok alatt visszacsinálható.

Használt kártya vásárlásakor is figyelj. Ha az eladó "feloldott" RTX 4080-at hirdet, kérd, hogy állítsa vissza az eredeti állapotot, és fizetés előtt legalább egy órán át teszteld a kártyát terhelés alatt.

Forrás: [Wccftech](https://wccftech.com/modder-unlocks-additional-256-cuda-cores-on-nvidia-geforce-rtx-4080/)
