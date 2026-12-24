---
title: "Itt a Kimi K3.2 Flash, a Moonshot olcsóbb és gyorsabb modellje 1 millió tokenes kontextussal"
description: "A kínai cég millió bemeneti tokenenként 0,30 dollárt kér. A modell a Kimi appban már elérhető, az API és a nyílt súlyok később jönnek."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, open-models]
date: 2026-12-24 07:23
image: /articles/kimi-k3-2-flash/share-hu.jpg
---

A kínai Moonshot bemutatta a Kimi K3.2 Flasht, egy kisebb nyelvi modellt, amelynél a sebesség és az alacsony ár volt a cél. A Kimi alkalmazásban és a weben most válik elérhetővé. Az API-t és a modell súlyait, amelyekkel a fejlesztők maguk is futtathatnák, a következő hetekre ígérik.

A Moonshot szerint ez az első próbálkozásuk egy kisebb, sebességre és költséghatékonyságra hangolt modellel. A megjelenést szűk körű tesztről szóló hírek előzték meg. A TechNode december 21-én egy X-en posztoló kiszivárogtatóra hivatkozva azt írta, hogy néhány korai felhasználó már próbálja.

## Mire képes

A K3.2 Flash legfeljebb 1 millió tokennyi szöveget lát egyszerre, ami nagyon hosszú dokumentumokhoz vagy sok fájlhoz is elég. A szöveg mellett képeket és videót is kezel.

A cég olyan munkára ajánlja, amelyből sok van, vagy amelynél gyors válasz kell:

- dokumentumok feldolgozása és osztályozása
- olyan alkalmazások, ahol számít a válaszidő
- böngészőben végzett feladatok automatizálása
- a nagyobb K3.1 Pro modell által kiadott részfeladatok

A bejelentésben nem szerepel sem a paraméterek száma, sem a licenc.

## Árak

Az API millió bemeneti tokenenként 0,30, millió kimeneti tokenenként 1,20 dollárba kerül majd. A gyorsítótárban már tárolt bemenet ára millió tokenenként 0,006 dollár, vagyis az új bemenet ötvenede. Ezzel azok az alkalmazások járnak a legjobban, amelyek újra és újra ugyanazt a hosszú utasítást küldik el.

## A teljesítménymérések a cégtől származnak

A bejelentés egy grafikonon a DeepSeek-V4.1-Flash-1214, a MiniMax M4, a GPT 6.2 Sol és a Claude Opus 5.5 modellel veti össze a K3.2 Flasht. Ezek a Moonshot saját mérései, független tesztet egyelőre nem találtunk.

Maga a cég is óvatos. Azt írja, hogy az igényesebb feladatokban a K3.1 Pro továbbra is erősebb, és a többi élvonalbeli modellhez képest is maradt lemaradás.

A gyengeségeket is felsorolja. A modell hajlamos túlmagyarázni a dolgokat. A legmagasabb gondolkodási fokozaton túl sokat rágódhat egy feladaton, ezért a Moonshot a mindennapokra a Low vagy a High beállítást javasolja. Ha fájlokkal dolgozik, olyanokat is megnézhet, amelyek nem tartoznak a feladathoz.

## Kínai chipekre hangolva

A modellt két kínai gyorsítóra optimalizálták, a Huawei Ascend 950DT-re és a T-Head Zhenwu M890-re. A TechNode szerint a Moonshot a K3.1 Prót is a Huawei-jel közösen igazította az Ascend hardverhez.

## Mi következik

Két dolog hiányzik még, az API és a súlyok. Pontos dátumot a bejelentés egyikhez sem ad, az API-ról az egyik helyen heteket, a másikon annyit ír, hogy hamarosan jön. A Kimi alkalmazásban akár 12 óráig is eltarthat, mire mindenkihez eljut a modell. Elérhető a Kimi Workben és a Kimi Code programozási eszközben is, ahol a `/model` paranccsal választható ki.

## Mit jelent ez a vállalkozásodnak

Az olcsó modell ott hasznos, ahol sok egyszerű tételt dolgozol fel. Ilyen a beérkező levelek szortírozása, a számlaadatok kinyerése vagy a termékek címkézése. A közölt áron 10 millió bemeneti és 1 millió kimeneti token 4,20 dollárba kerülne.

Mielőtt terveznél vele, három dologra figyelj:

- Próbáld ki a saját dokumentumaidon, magyar nyelvűeken is. A bejelentés grafikonjából nem derül ki, hogyan boldogul velük.
- Nézd meg, hol dolgozzák fel az adataidat. Személyes vagy bizalmas adatnál előbb tisztázd a szerződést és a GDPR-kérdéseket. Ha megjelennek a nyílt súlyok és ismert lesz a licenc, a saját hardveren futtatás is szóba jöhet.
- Mivel a modell a feladatán kívüli fájlokat is megnyithat, csak ahhoz a mappához adj neki hozzáférést, amelyre szüksége van.

Források: [Moonshot AI](https://www.kimi.ai/blog/kimi-k3-2-flash), [TechNode](https://technode.com/2026/12/21/moonshot-ai-reportedly-begins-testing-kimi-k3-2-flash-with-1-million-token-context-window/)
