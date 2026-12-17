---
title: "A Haiku tiltja az MI-kódot, most mégis MI-vel talált hibajelentések árasztják el"
description: "A Haiku novemberi jelentése szerint a csapat lemarad az LLM-ekkel talált hibák javításában, sok a RenkuOS forkból ered. Generált szöveg nem lehet a jelentésekben."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "1980-as évekbeli 8 bites otthoni számítógépek gyűjteménye"
coverCredit: "Fotó: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-hírek, nyílt forráskód, mesterséges intelligencia]
date: 2026-12-17 07:21
image: /articles/haiku-os-flooded-by-llm-bug-reports/share-hu.jpg
---

A BeOS ihlette nyílt forráskódú operációs rendszer, a Haiku fejlesztői szerint egyre nehezebb lépést tartani a nagy nyelvi modellek (LLM-ek) segítségével talált hibák bejelentéseivel. A projekt hétfőn, december 14-én megjelent [novemberi jelentése](https://www.haiku-os.org/blog/waddlesplash/2026-12-14-haiku_activity_contract_report_november_2026/), amelyet waddlesplash fejlesztő írt, úgy fogalmaz, hogy a csapat „falling behind somewhat”, vagyis kissé lemaradt az LLM-ekkel talált hibák kezelésében. A [Phoronix](https://www.phoronix.com/news/Haiku-OS-November-2026) még aznap beszámolt a jelentésről.

## Honnan jönnek a jelentések

A Haiku nem fogad el MI által generált kódot. Egyes forkok viszont igen. A legismertebb a RenkuOS, amely kifejezetten szívesen lát MI-vel készült hozzájárulásokat, és a [Phoronix](https://www.phoronix.com/news/RenkuOS-AI-Haiku-Vulkan) szerint Vulkan-támogatáson dolgozik. Akik ezeknek a forkoknak a változtatásait vizsgálják, olyan hibákat is találnak, amelyek a Haikuban is megvannak, és ezeket az eredeti projektnél jelentik be.

A hibák nagy része apróság, néhányuk azonban alapos elemzést és nagyobb módosítást igényel. A jelentés arra számít, hogy decemberben még több LLM-ből eredő hibajelentés és kódaktivitás érkezik. Pontos számot a beérkezett jelentésekről nem közöl.

## Az új szabályok

A Haiku csapata nem utasítja el a jelentéseket azért, mert MI-vel találták a hibát. „A bug is a bug no matter how it's discovered”, vagyis a hiba az hiba, akárhogy is fedezték fel, írja a jelentés, és az LLM-ekkel talált hibákat is nyugodtan lehet javítani. A határt máshol húzzák meg:

- MI által generált kód továbbra sem kerülhet a forráskódba.
- Az LLM-mel generált teszteseteket megtűrik, ha egy hibajegyhez csatolják őket, de beolvasztani nem lehet őket.
- LLM-mel generált szöveg nem szerepelhet hibajelentésekben és a fórumon. A bejelentőnek saját szavaival kell leírnia a problémát.
- Aki nem tudja saját szavaival leírni a problémát, és nincs bizonyítéka arra, hogy az gyakorlati gondot okoz, ne nyisson hibajegyet.

A jelentés nyugodtan kezeli az áradatot. Úgy érvel, hogy az ilyen hibák utánpótlása idővel elfogy, a javításuk pedig rutinszerű karbantartás, amely felszabadítja a többieket a szórakoztatóbb munkára. A jelentés azt is megmagyarázza, miért nem kér a projekt MI-kódot: ha a fejlesztést gépekre bízzák, az személytelennek tűnik, a Haiku küldetése pedig az emberek által, embereknek készülő szoftver.

## Egyéb novemberi fejlesztések

A hónap rendes fejlesztési munkát is hozott. A Terminal jobban kezeli az egéreseményeket. Több fájlrendszer-javítás készült, köztük az XFS-attribútumok olvasásáé. Logikai hibákat és versenyhelyzeteket javítottak a HDA hang-, a PS/2- és az USB-meghajtókban. Az UDP teljesítménye javult, mert több esetben elkerülik a pufferek másolását. A sok hibajavítás egy része LLM-ek által talált problémákat orvosolt.

## Mit jelent ez a vállalkozásodnak

- Számíts arra, hogy a cégednél használt nyílt forráskódú komponensekben is egyre több MI-vel talált hibát jelentenek. A szűkös idejű karbantartók lassabban reagálhatnak, ezért tervezz be saját javításokat vagy hozzájárulásokat.
- Ha a fejlesztőid hibát jelentenek egy upstream projektnek, maguk írják meg a jelentést, és mutassák meg a valós hatást. Sok projekt már elutasítja a generált szöveget.
- A Haiku megközelítése belső projektekhez is jó középút: a találatot elfogadod, de egy embernek kell megmagyaráznia és vállalnia a javítást.

Forrás: [Phoronix](https://www.phoronix.com/news/Haiku-OS-November-2026), [Haiku Project](https://www.haiku-os.org/blog/waddlesplash/2026-12-14-haiku_activity_contract_report_november_2026/)
