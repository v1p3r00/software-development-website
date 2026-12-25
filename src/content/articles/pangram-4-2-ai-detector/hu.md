---
title: "Pangram 4.2: a legújabb modellek szövegeire tanították újra az AI-detektort"
description: "A cég szerint 12 friss AI-modell szövegeinek 98,23 százalékát ismeri fel. A magyar a támogatott nyelvek között van, jogi szövegeknél viszont gyengébb."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, ai, ai-tools]
date: 2026-12-25 07:15
image: /articles/pangram-4-2-ai-detector/share-hu.jpg
---

A Pangram Labs kiadta AI-szövegfelismerőjének 4.2-es változatát, amelyet a legújabb vezető nyelvi modellek szövegeivel tanított újra. A december 23-i modellkártya szerint az eszköz 12 friss AI-modell dokumentumainak 98,23 százalékát felismeri. A dokumentumban szereplő összes adat a cég saját méréséből származik.

## Mi változott a 4.1-hez képest

A felépítés ugyanaz maradt. A Pangram több, új modellekkel készített szöveget adott a tanítóanyaghoz, és kisebb hibákat javított. Hogy miért volt erre szükség, azt a GPT-6.3 Astra eredményei mutatják. A 4.1-es verzió a modell szövegeinek 7,1 százalékát nem vette észre, a 4.2-es már csak 2,2 százalékát.

A legnagyobb javulást a hosszú szépirodalmi szövegek hozták. Egy nehéz tesztsorozaton 48-ról 0,3 százalékra esett az átcsúszó AI-szövegek aránya. A 12 modell összesen 126 846 dokumentumából az eszköz 1,77 százalékot nem ismert fel.

## Milyen gyakran gyanúsít meg embert

Ha diákok, pályázók vagy szerzők szövegeit ellenőrzöd, a téves riasztás fontosabb kérdés, mint az átcsúszó szöveg. A Pangram ezeket az arányokat közli:

- 0,0107 százalék egymillió, ember által írt angol webes dokumentumon, vagyis nagyjából minden 9300. szöveg
- 0,007 százalék egy hasonló, 104 nyelvet lefedő gyűjteményen
- átlagosan 0,009 százalék 11 emberi szövegtípuson, a 4.1-es verzióban ez 0,014 százalék volt

Több olyan esszégyűjteményen, amelyet nem angol anyanyelvűek írtak angolul, egyetlen téves gyanúsítás sem történt.

## Hol gyenge

A modellkártya a korlátokat is megnevezi. A tanításból kihagyott, AI-jal írt jogi állásfoglalások 23 százalékát nem ismerte fel, ez a leggyengébb eredménye. Az AI-szövegeket álcázó StealthGPT eszközzel átírt szövegeknél 2,7 százalék csúszott át.

A Pangramnak legalább 50 szavas, teljes mondatokból álló, folyamatos szöveg kell. Nem való kódhoz, vershez, recepthez, matematikához, leirathoz és gépi fordításhoz. A cég azt javasolja, hogy PDF helyett sima szöveget vagy .docx fájlt adj meg, és előbb töröld a fejléceket meg a felesleges részeket.

A támogatott nyelvek listáján ott van a magyar, a cseh, a lengyel és a német is. A szlovák nem szerepel rajta, bár a cég szerint az eszköz más nyelveken is működhet.

## Hogyan olvasd az eredményt

Az eszköz a dokumentum minden részét emberi, AI-jal segített vagy AI által írt kategóriába sorolja. Egy teljes dokumentum akkor számít emberinek, ha a karaktereinek legalább 90 százaléka annak tűnik, és akkor AI-szövegnek, ha legalább 80 százaléka gépi. A kettő közötti eredmény vegyes. Arra is becslést ad, hogy átment-e a szöveg egy úgynevezett humanizáló eszközön.

A Pangram elismeri, hogy a hibaarány nem nulla, és hogy egy téves vád súlyos kárt okozhat.

## Mit jelent ez a vállalkozásodnak

Egy ilyen detektor segíthet a szabadúszóktól kapott cikkek, a termékértékelések vagy az álláspályázatok ellenőrzésében. Az eredménye viszont csak arra elég, hogy rákérdezz, bizonyítéknak kevés.

- Először döntsd el, mit engedsz meg. Sok cégnél belefér az AI a szerkesztésben, de tudni akarnak róla.
- Egyetlen pontszám alapján soha ne utasíts el embert vagy szöveget. Kérj vázlatot, jegyzetet vagy egy rövid beszélgetést.
- Fordított szöveget ne ellenőrizz vele, mert a cég szerint erre nem alkalmas.
- Nézd meg az adatvédelmi szabályaidat, mielőtt pályázatot vagy ügyfélanyagot töltesz fel egy külső szolgáltatáshoz.

A közölt számok nagy része angol szövegekről szól, ezért magyarul előbb próbáld ki olyan írásokon, amelyeknek ismered a szerzőjét.

Forrás: [Pangram Labs](https://www.pangram.com/research/model-card/pangram-4-2)
