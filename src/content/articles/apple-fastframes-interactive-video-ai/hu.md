---
title: "Az Apple FastFrames kutatása 50 ezredmásodperc alá viszi az MI-videó reakcióidejét"
description: "Az Apple és a Cornell kutatói bemutatták a FastFrames videomodelleket, amelyek szinte azonnal reagálnak a billentyűzetre. A kód és a modellsúlyok nyilvánosak."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, mesterséges intelligencia, apple]
date: 2026-12-10 07:20
---

Az Apple kutatói közzétették a FastFrames nevű MI-videógeneráló modellcsaládot, amely elég gyorsan reagál a felhasználó parancsaira ahhoz, hogy interaktívan lehessen használni, például billentyűzettel bejárni egy generált virtuális világot. A „FastFrames: Video Generation at Interactive Latency” című tanulmány szerzői az Apple-tól és a Cornell Egyetemről érkeztek. A 9to5Mac december 8-án, kedden számolt be róla, az Apple pedig a kódot a GitHubon, a modellsúlyokat a Hugging Face-en tette elérhetővé.

Két változat készült. A FastFrames-S 1,3 milliárd, a FastFrames-L 14 milliárd paraméteres. Mindkettő 480p felbontású videót generál. A tanulmány összefoglalója szerint a kisebb modell „runs at 36 ms per frame, or 28 responses per second (RPS), on a single B200 GPU”, vagyis egyetlen B200 GPU-n képkockánként 36 ezredmásodperc alatt, másodpercenként 28 válasszal fut. A nagyobb modell nyolc GPU-s gépen 45 ezredmásodperces képkockaidőt, azaz másodpercenként 22 választ ér el.

## Miért a késleltetés a nehéz rész

Az interaktív videomodellek minden új képkockát a felhasználó cselekvésére reagálva állítanak elő. Ha túl hosszú a késés a billentyűleütés és a képernyőn látható változás között, az élmény széthullik. A kutatók legfeljebb 50 ezredmásodpercet tűztek ki célul, olyan kutatásokra hivatkozva, amelyek szerint az emberek nagyjából 50-60 ezredmásodperctől kezdik észrevenni a késést.

A hatás bemutatására optimalizációikat egy meglévő interaktív modellen, a LingBoton alkalmazták. A billentyűleütés és a kamera mozdulása közötti késés 827 ezredmásodpercről 52-re csökkent. Egyetlen Nvidia B200 GPU-n a FastFrames-S 36 ezredmásodpercet ért el, a FastFrames-L viszont 158-at, így elmaradt a céltól. Nyolc B200 GPU-n a FastFrames-L 45, a FastFrames-S 14 ezredmásodpercre gyorsult. Más, hasonló méretű friss videomodellekhez képest a csapat hasonló vagy kissé jobb képminőséget és azonos hardveren akár 10,6-szor kisebb válaszidőt közöl.

## Hogyan csinálták

A tanulmány szerint a fő modell körüli részek a teljes futási késleltetés több mint felét adják. A csapat ezért ezeket cserélte le. A szokásos VAE-dekóder helyett, amely a modell belső reprezentációját pixelekké alakítja, a FastFrames egy könnyű pixeldekódert használ. Ez B200-on körülbelül 1 ezredmásodperc alatt fut, szemben a Wan VAE 147 ezredmásodpercével. Egy kis KV-finomító hálózat váltja ki a fő diffúziós transzformer egy extra futását, ez az 1,3 milliárdos modellnél nagyjából 2, a 14 milliárdosnál 6 ezredmásodpercet vesz igénybe.

Ehhez jönnek a rendszerszintű változtatások: állandó gyorsítótár-pufferek, összevont műveletek, a figyelmi gyorsítótár párhuzamos feldolgozása, CUDA-gráfok, a többgépes változatnál pedig NVLinken keresztüli kontextuspárhuzamosítás. Egyetlen B200-on ezek az 1,3 milliárdos modell fő lépését 41,6-ról 16,4 ezredmásodpercre, kontextuspárhuzamosítással pedig 5,8 ezredmásodpercre rövidítik. Mindkét modell a nyílt Wan 2.1 videomodellekre épül.

## Mit gondoltak a tesztelők

Egy vak tesztben a résztvevők az eredeti LingBottal és a FastFrames-változattal is bejártak egy virtuális környezetet. 72 százalékuk a FastFrames-t találta jobban reagálónak, az eredetit csak 9 százalék. 47 százalék szerint jobban irányítható, 49 százalék szerint pedig alkalmasabb játékra. Fotórealizmusban a gyorsabb változat nem nyert: 19 százalék preferálta, 27 százalék az eredetit, 54 százalék pedig nem látott különbséget.

A kutatók nyitott kérdéseket is felsorolnak: a felbontás növelése a reakcióidő romlása nélkül, a generált környezetek hosszabb távú következetessége, valamint az interaktív videomodellek futtatása magán az eszközön. A 9to5Mac a munkát a Google Project Genie-hez hasonlítja, amely a felhasználó cselekvéseire reagálva generál bejárható világokat.

## Mit jelent ez a vállalkozásodnak

A FastFrames kutatás, nem termék, és adatközponti GPU-kon fut, amelyek sokkal drágábbak bármely fogyasztói eszköznél. Megmutatja viszont, hol vannak a szűk keresztmetszetek az interaktív generatív videóban, és mivel az Apple közzétette a kódot és a súlyokat, a fejlesztők maguk is kipróbálhatják a megközelítést. Ha a csapatod játékprototípusokon, oktatási szimulációkon vagy interaktív termékbemutatókon dolgozik, ebből felmérheted, milyen közel van a valós idejű generált videó a gyakorlati használhatósághoz, és ma mekkora GPU-kapacitást igényelne.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/08/apples-experimental-ai-model-lets-users-interact-with-video-as-it-is-generated/), [arXiv-tanulmány](https://arxiv.org/pdf/2611.23226), [FastFrames projektoldal](https://apple-aiml-research.github.io/ml-fastframes/)
