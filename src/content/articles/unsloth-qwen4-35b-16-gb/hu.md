---
title: "16 GB memóriás gépre zsugorította az Unsloth az Alibaba Qwen4-35B AI-modelljét"
description: "Az Unsloth saját mérése szerint a 15,7 GB-os változat az eredeti teszteredményeinek nagyjából 95 százalékát hozza. A fájlok ingyen letölthetők."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, open-source]
date: 2026-12-30 07:04
image: /articles/unsloth-qwen4-35b-16-gb/share-hu.jpg
---

Az Unsloth tömörített változatokat adott ki a kínai Alibaba Qwen4-35B-A3B nevű AI-modelljéből. A kisebbeket 16 GB memóriával rendelkező számítógépekre szánja. A fájlokat 2026. december 28-án jelentette be, a Wccftech egy nappal később írt róluk. Az alábbi teljesítményadatok mind az Unslothtól származnak, független mérés még nem erősítette meg őket.

## Hogyan lesz kisebb a modell

Egy AI-modell több milliárd számból áll. A hivatalos, FP8 nevű változatban mindegyik 8 bitet foglal. A kvantálás kevésbé pontosan tárolja ezeket a számokat, így kisebb lesz a fájl, és kevesebb memória kell hozzá. Ennek általában némi minőségromlás az ára.

Az Unsloth nem minden részt rövidít egyformán. Megméri, melyik rész számít a legtöbbet az eredményben, és azt pontosabban hagyja meg. Ehhez a kiadáshoz programozási feladatokkal, következtetéssel, többnyelvű beszélgetésekkel és strukturált adatokkal ismételte meg a mérést. A fájlok GGUF formátumúak, ezt gyakran használják AI-modellek saját gépen való futtatására.

## A számok

Az Unsloth öt, programozásról és eszközhasználatról szóló teszten vetette össze a változatait a hivatalossal. Ezeket az eredményeket közölte:

- **12,5 GB:** az eredeti teljesítményének 93,35 százaléka
- **15,7 GB:** 95,06 százalék
- **17,9 GB:** 96,08 százalék
- **24,5 GB:** 97,08 százalék
- **39,9 GB:** 98,45 százalék

A DeepSWE v1.1 nevű teszten a 15,7 GB-os változat a feladatok 64,60 százalékát oldotta meg, az eredeti a 65,49 százalékát. Az Unsloth azt is állítja, hogy a változatai 10-20 százalékkal kevesebb gondolkodási tokent használnak a versenytársakénál, vagyis kevesebb köztes szöveggel jutnak el a válaszig.

GeForce RTX 5090 videokártyával a cég másodpercenként akár 450 tokenes sebességet ígér a 24,5 GB-os változatnál. A token rövid szövegdarab, sokszor egy szó része.

## Az apró betű a 16 GB-ról

A megadott méretekben nincs benne a modell Engram nevű része, egy nagy keresőtábla. Ez maradhat az SSD-n, így nem kell a memóriában elférnie, de a meghajtón helyet foglal.

Egy 15,7 GB-os fájl mellett egy 16 GB-os gépen szinte semmi nem marad szabadon, pedig az operációs rendszernek és a többi programnak is kell memória. A hosszabb beszélgetések és dokumentumok ezen felül is foglalnak. Ilyen gépen a 12,5 GB-os változattal reálisabb kezdeni, 24 vagy 32 GB memóriával pedig kényelmesebb a helyzet.

A fájlok ingyen letölthetők a Hugging Face-ről, az AI-modellek megosztóoldaláról. Az Unsloth Desktop programban vagy a népszerű, nyílt forráskódú llama.cpp kompatibilis verzióiban futnak.

## Mit jelent ez a vállalkozásodnak

Egy saját gépen futó modell úgy is tud dolgozni, hogy a dokumentumaidat nem küldöd el külső szolgáltatónak. Ez hasznos szerződéseknél, ügyféllevelezésnél vagy olyan forráskódnál, amely nem hagyhatja el a céget. Kérdésenként sem kell fizetned, a hardver és az áram viszont pénzbe kerül.

Mielőtt számítasz rá, próbáld ki. Válassz ki 20 valódi feladatot a munkádból, futtasd le a kis változaton és a mostani szolgáltatásodon is, majd hasonlítsd össze a válaszokat. Magyarul is teszteld, mert a közölt mérések főleg programozásról szólnak. Üzleti használat előtt nézd meg a modell licencét, és ami ügyfélhez kerül, azt ember is olvassa át.

Forrás: [Wccftech](https://wccftech.com/unsloth-squeezes-alibabas-qwen4-35b-ai-into-just-16-gb-of-ram-delivering-near-fp8-performance-with-its-new-ggufs/)
