---
title: "Képből részletes 3D-s formát készít a Microsoft új modellje, a TRELLIS.3"
description: "A kutatási modell 3D-s tárgyakat hoz létre, módosít és bővít. A kód MIT licenccel nyilvános, a betanított súlyok kiadása viszont még jóváhagyásra vár."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, creative-tools, 3d-graphics]
date: 2027-01-02 07:23
image: /articles/microsoft-trellis-3-image-to-3d/share-hu.jpg
---

A Microsoft Research bemutatta a TRELLIS.3-at, egy AI-modellt, amely képből vagy szövegből készít 3D-s formát, és a meglévőket is tudja módosítani vagy bővíteni. A tanulmány 2026. december 30-án került fel az arXivra, a kód pedig a GitHubon van. Letölteni és elindítani egyelőre nem tudod, mert a betanított modell súlyait nem adták ki.

A projektben a Csinghua Egyetem és a Kínai Tudományos és Műszaki Egyetem kutatói is részt vettek. A tanulmány címe magyarul nagyjából: Egységes 3D-generáló modell az ágensek korára.

## Egy modell több feladatra

Sok 3D-generátor egyetlen lépésben készít a képből kész tárgyat. Ha egy részlet rossz, általában elölről kell kezdeni. A TRELLIS.3 több kisebb lépésre bontja a munkát, és mindegyikhez ugyanazt a modellt használja:

- teljes tárgy létrehozása
- kijelölt terület módosítása
- különálló alkatrész készítése
- részletek finomítása
- jelenet bővítése

A szerzők célja, hogy az ember vagy egy AI-ágens szabadon kombinálja ezeket. Egy ágens például elkészíthetné egy szobor alapját, hozzáadhatna egy külön részt, aztán csak az arcot finomítaná. Ez a mi példánk, az elvet szemlélteti.

## Mi van benne

A modellnek 3,88 milliárd paramétere van. Sok hasonló rendszer először tömörített, rejtett formába alakítja a 3D-s alakzatot, és azt generálja. A TRELLIS.3 ezt a lépést kihagyja, és közvetlenül a felülettel dolgozik egy apró kockákból, vagyis voxelekből álló rácsban.

A bemenet értelmezéséhez két meglévő modellt használ, a Qwen3-VL-t és a DINOv3-at. A kód oldala szerint legfeljebb nyolc referenciaképet, szöveges leírást vagy a kettőt együtt is elfogadja.

A projekt oldalán 210 példa látható, mindegyik egyetlen képből, 2048³-os felbontásban készült, és van egy 4096³-os minta is. A nyilvános kód 512³, 1024³ és 2048³ felbontást kínál. A szerzők szerint a képből 3D feladatban jobb minőséget ad a korábbi módszereknél, a TRELLIS.2-nél is. Ez egyelőre a saját összehasonlításuk.

## Mit használhatsz belőle most

A kód MIT licencű, ami az egyik legmegengedőbb licenc. Három korlátra figyelj:

- **Hiányoznak a súlyok.** A GitHub-oldal szerint a kiadásuk jóváhagyástól függ. Nélkülük a kód nem tud semmit generálni.
- **Csak a formagenerálás van benne.** A tanító kód még a teendők között szerepel.
- **Egyes részeknek saját licencük van.** A háttér eltávolítására használt RMBG-2.0 nyílt súlyai csak nem kereskedelmi célra szólnak.

A projektoldal azt is írja, hogy a TRELLIS.3 „tisztán kutatási projekt”, az ott közölt anyagokat pedig nem kereskedelmi használatra szánják. A kód MIT licencét ezért ezzel a megjegyzéssel együtt érdemes olvasni.

## Milyen gép kell hozzá

Az útmutató Linuxot, Python 3.12-t és olyan NVIDIA videokártyát kér, amely kezeli a BF16 számformátumot. Sem a projekt oldala, sem a GitHub nem írja, mennyi videomemória kell, és meddig tart egy tárgy elkészítése. Ha a TRELLIS.3 miatt vennél kártyát, várd meg ezeket az adatokat.

## Mit jelent ez a vállalkozásodnak

Játékstúdióknak, webshopoknak és tervezőknek a helyi szerkesztés a legérdekesebb. Több időt spórol az az eszköz, amely csak a kijelölt részt módosítja, mint az, amely mindig elölről kezdi. A TRELLIS.3-at most figyelni érdemes, szolgáltatást még ne építs rá.

Mielőtt bármelyik 3D-generátort üzleti munkára használnád, négy dolgot ellenőrizz:

- a kód, a súlyok és minden segédmodell licencét
- azt, hogy van-e jogod a bemeneti képhez
- azt, hogy elég tiszta-e a háló a játékmotorodhoz, a webshopodhoz vagy a nyomtatódhoz
- azt, hogy csak formát kapsz, vagy színeket és anyagokat is

3D nyomtatásnál a szeletelőben mindig nézd meg a falvastagságot és a modell lyukait. Ami a képernyőn jól mutat, azt még nem biztos, hogy ki is lehet nyomtatni.

Forrás: [Microsoft TRELLIS.3](https://microsoft.github.io/TRELLIS.3/), [GitHub](https://github.com/microsoft/TRELLIS.3), [arXiv](https://arxiv.org/abs/2612.49085)
