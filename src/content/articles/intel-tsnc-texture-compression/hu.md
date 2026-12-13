---
title: "Az Intel nyílt forrásúvá tette a TSNC neurális textúratömörítést, akár 18-szor kisebb textúrákkal"
description: "Az Intel MIT-licenc alatt adta ki a Texture Set Neural Compression technológiát, amely teljes PBR-textúrakészleteket tömörít kis neurális hálóval."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, nyílt forráskód, játékfejlesztés, grafika]
date: 2026-12-13 07:26
image: /articles/intel-tsnc-texture-compression/share-hu.jpg
---

Az Intel kiadta a Texture Set Neural Compression (TSNC) nevű nyílt forrású neurális tömörítési technológiát, amelyet valós idejű renderelésre szánt. A cég „korai karácsonyi ajándéknak” nevezte a fejlesztőknek. A kiadásról december 11-én, pénteken a Phoronix számolt be. A kód MIT-licenc alatt érhető el a GitHubon, és az Intel szerint a tömörítetlen textúrákhoz képest akár 18-szor kisebb memóriát foglal.

## Az egész anyag egyszerre

A modern játékok fizikai alapú renderelést (PBR) használnak, ahol minden anyagot több textúratérkép ír le: alapszín, normál, érdesség, fémesség, környezeti takarás és mások. Ezek a készletek tárhelyet, letöltési sávszélességet, videomemóriát és GPU-memória-sávszélességet foglalnak.

A hagyományos blokktömörítés, például a DirectX BC-formátumai, minden térképet külön kezel. Az Intel fejlesztői oldala szerint a TSNC ehelyett a teljes textúrakészletet egy tömör látens reprezentációba és egy kis többrétegű perceptronba (MLP), vagyis egy egyszerű neurális hálóba kódolja. Futás közben az alkalmazás az MLP-t kiértékelve állítja elő a szükséges csatornákat. A látens felületeket BC1 formátumban tárolja, így a GPU meglévő textúramintavételező és -szűrő hardvere továbbra is használható.

## A számok

Az Intel példája három 4096 x 4096-os textúrát használ, a tömörítés egy Intel Core Ultra 9 285K processzoron futott:

- Tömörítetlenül: 192 MB
- Hagyományos BC7, BC5 és BC1 tömörítéssel: 40 MB, 4,8-szoros csökkenés
- TSNC „High” beállítással: 20 MB, 9,6-szoros csökkenés
- TSNC „Low” beállítással: 10,63 MB, nagyjából 18-szoros csökkenés

Az Intel szerint a módszer „gyakorlati szempontból megfelelő” képminőséget tart meg, de az oldal nem közöl számszerű minőségi méréseket és képidő-adatokat sem.

## Mi van az SDK-ban

A kiadás C és C++ API-t tartalmaz a tömörítéshez és a kitömörítéshez, egy HLSL API-t a shaderen belüli kitömörítéshez, valamint három parancssori eszközt: a `tsnc_encoder`, a `tsnc_decoder` és a `tsnc_dump` programot, utóbbi egy csomag fejlécét, hálóparamétereit és látens felületeit mutatja meg. Van egy grafikus TSNC Editor is interaktív tömörítéshez, élő előnézethez és diagnosztikához.

A kód platformfüggetlennek készült, de a build szkriptek jelenleg a Windows 11-et és a Direct3D 12-t célozzák. A minimális követelmény a D3D12 Shader Model 6.2-vel, ami az Intel szerint gyakorlatilag bármely D3D12-eszközt lefedi.

A hardveresen gyorsított kitömörítés a D3D12 LinAlg API-t használja mátrixegységgel rendelkező GPU-kon, például az Intel XMX egységein. Ehhez a DirectX 12 Agility SDK 1.621 és a Shader Model 6.10 kell. Az Intel elsősorban az Arc B-sorozatra koncentrál, de közlése szerint a LinAlg mintavételezést az NVIDIA RTX 4000 és 5000, valamint az AMD RX 9000 sorozatán is ellenőrizték, ehhez gyártói illesztőprogram-támogatás is kellhet. Más hardveren egy fúziós szorzás-összeadásra (FMA) épülő tartalék útvonal működik. A Phoronix szerint a funkciók többsége az Arc A-sorozaton is fut.

Az Intel oldala kapcsolódó munkaként Belcour és Benyoub 2025-ös tanulmányára hivatkozik a hardveresen gyorsított neurális blokktextúra-tömörítésről.

## Mit jelent ez a vállalkozásodnak

A játékstúdióknál és minden valós idejű 3D-s szoftvernél, például vizualizációs, digitálisiker- vagy oktatóalkalmazásoknál a textúrák gyakran a letöltés legnagyobb részét adják, és sokszor ezek miatt fogy el a videomemória. Egy MIT-licences eszköz licenctárgyalás nélkül kipróbálható és beépíthető. Bevezetés előtt érdemes a saját anyagokon mérni a TSNC-t, mert az Intel nem közölt minőségi és teljesítményadatokat, és megnézni, hogyan fér bele a neurális dekódoló futásideje a képkocka-keretbe a felhasználók valós GPU-in.

Forrás: [Phoronix](https://www.phoronix.com/news/Intel-Texture-Set-Neural-TSNC), [Intel](https://www.intel.com/content/www/us/en/developer/topic-technology/gamedev/tsnc.html)
