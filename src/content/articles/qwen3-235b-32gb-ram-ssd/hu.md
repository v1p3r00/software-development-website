---
title: "Egy kutató 32 GB RAM-os, GPU nélküli PC-n futtatta az Alibaba 235 milliárd paraméteres Qwen3 modelljét, NVMe SSD-ről streamelve"
description: "Egy arXiv-tanulmány szerint a Qwen3-235B-A22B csak CPU-val, 32 GB RAM-os Windows-gépen is fut, legfeljebb 0,38 token/s sebességgel, a szakértői súlyokat SSD-ről töltve."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe SSD meghajtó"
coverCredit: "Fotó: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-hírek, ai, qwen, alibaba]
date: 2026-12-12 07:22
image: /articles/qwen3-235b-32gb-ram-ssd/share-hu.jpg
---

Egy független kutató megmutatta, hogy az Alibaba 235 milliárd paraméteres Qwen3-235B-A22B nyelvi modellje egy átlagos, 32 GB RAM-mal szerelt asztali PC-n is elfut GPU-gyorsítás nélkül, ha a modell nagy részét egy NVMe SSD-ről streameli. Shriniwas Ramesh Suram az arXiven közzétett, „Capacity-Law Serving of a 235B Mixture-of-Experts Model on 32 GB Host Memory: Routing Traces and Union Demand on a Consumer SSD” című tanulmányában írja le a megoldást. A Wccftech december 11-én, pénteken számolt be a munkáról.

Az eredmény inkább koncepcióbizonyítás, mint gyakorlati módszer egy csúcsméretű modellel való beszélgetésre. A rendszer a legjobb esetben is 0,38 tokent állított elő másodpercenként.

## A hardver és a probléma

A Wccftech szerint a tesztgép egy Windows 11-es PC volt Intel Core i9-12900 processzorral, 32 GB rendszermemóriával és NVMe SSD-vel. Volt benne egy 8 GB memóriás Nvidia GeForce RTX 3070 videokártya is, de az végig tétlen maradt. A tanulmány szerint a következtetés kizárólag CPU-n, llama.cpp-vel, WSL2 alatt futott.

A Qwen3-235B-A22B szakértőkeverék (mixture-of-experts, MoE) modell. Összesen 235 milliárd paramétere van, de tokenenként csak nagyjából 22 milliárdot használ, mert minden tokent néhány specializált, úgynevezett szakértő alhálózathoz irányít. Még 4 bites pontosságra tömörítve, GGUF formátumban is körülbelül 133 GB a modell, ami nagyjából a gép memóriájának négyszerese.

A kézenfekvő megoldás nem működik. A tanulmány megfogalmazásában: „A teljes CPU-s mmap elhasal egy 105 GB-os CPU_REPACK puffer lefoglalásánál” (Full CPU mmap dies allocating a 105 GB CPU_REPACK buffer).

## Szakértők streamelése SSD-ről

Suram módszere a gyakran használt adatokat a RAM-ban tartja, a szakértői súlyokat pedig igény szerint tölti be az SSD-ről, rögzített számú szakértői gyorsítótár-hellyel. Nyolc hellyel a modell másodpercenként 0,29, tizenkettővel 0,38 tokent állított elő. A folyamat memóriahasználata a csúcson 16,70 GiB volt, a WSL számára elérhető 21 GiB-on belül.

Az SSD tartósan nagyjából 2,34-2,37 GB/s sebességgel teljesítette a véletlenszerű közvetlen olvasásokat. A szűk keresztmetszet az, hogy a modellnek szükséges szakértők a szöveg generálása közben folyamatosan változnak. A mérések szerint négy token alatt a modell átlagosan 18,98 különböző szakértőt használt, többet, mint amennyi egy 16 helyes gyorsítótárba belefér. Emiatt nehéz előre megjósolni, mit kell betölteni, az SSD sávszélessége pedig messze elmarad a RAM-étól vagy a VRAM-étól.

A Wccftech becslése szerint ilyen sebességgel egy 500 szavas válasz nagyjából fél óráig tartana, a prompt feldolgozását nem számítva. Összehasonlításként a lap megjegyezte, hogy a Microsoft ugyanezt a Qwen3 modellt több összekapcsolt Windows-PC-n nagyjából 18,5 token/s sebességgel mutatta be. A kód a tanulmány mellett a GitHubon is elérhető.

## Mit jelent ez a vállalkozásodnak

Kevés csapat akar fél órát várni egy válaszra, és maga a tanulmány is főként azt méri, hogyan viselkedik a MoE-útválasztás szűkös memória mellett. Az értéke a számokban van. Megmutatja, hogy a nagy MoE-modellek olcsó hardveren való futtatását a memória mérete korlátozza, nem a nyers számítási teljesítmény, és hogy SSD-s streameléssel egyáltalán elindíthatók.

Ha adatvédelmi vagy költségokokból helyben futtatnál AI-t, a gyakorlati tanulság az, hogy a modell méretét a hardverhez kell igazítani. A néhány milliárd aktív paraméteres, kisebb MoE-modellek munkaállomásokon is használható sebességgel futnak, a 200 milliárd paraméter feletti modellekhez viszont továbbra is sok RAM, GPU-memória vagy több gép kell. Az ilyen kutatások a llama.cpp-hez hasonló futtatókörnyezetek fejlesztését is segítik, így az okosabb szakértői gyorsítótárazás idővel a hétköznapi hardveren is javulhat.

Forrás: [arXiv](https://arxiv.org/abs/2612.15529), [Wccftech](https://wccftech.com/researcher-runs-alibabas-massive-235b-ai-model-on-a-pc-with-just-32-gb-of-ram-and-no-gpu-acceleration-using-an-ordinary-ssd/)
