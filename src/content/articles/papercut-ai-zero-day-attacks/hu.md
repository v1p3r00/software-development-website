---
title: "MI-vel készült nulladik napi támadások érik a PaperCut szervereit"
description: "Még nem javított hibákat használnak ki az internetről elérhető PaperCut NG és MF szervereken. A gyártó a lekapcsolásukat kéri, a frissítés december 28-án jön."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, security, vulnerabilities]
date: 2026-12-25 07:44
image: /articles/papercut-ai-zero-day-attacks/share-hu.jpg
---

A PaperCut arra kéri ügyfeleit, hogy válasszák le az internetről az NG és MF nyomtatáskezelő szervereket, mert támadók olyan hibákat használnak ki, amelyekre még nem érhető el javítás. A cég 2026. december 24-i közleménye mesterséges intelligenciával készített, összetett, többlépcsős támadásokról ír. A frissítés december 28-án, világidő szerint 23 órakor jelenik meg.

## Amit tudni lehet

A PaperCut szerint célzottan támadják az internet felé nyitott szervereket. A hibákról biztonsági hírszerző csoportok és az Anthropic értesítette bizalmasan. A cég elmondása alapján az Anthropic kutatói gyanús tevékenységet észleltek, majd a Claude modellel azonosították a lehetséges támadási módokat, és laborban meg is ismételték őket.

CVE-azonosítót, műszaki részleteket, a támadók kilétét és a feltört szerverek számát egyelőre nem közölték. Bővebb tájékoztatást a frissítések megjelenése utánra ígérnek.

A PaperCut úgy látja, hogy a támadók az év végi ünnepekre időzítettek, amikor kevesebben dolgoznak az informatikai csapatokban.

## Érintett verziók

- A javított kiadás az NG és az MF esetében a 26.0.8 és a 25.0.15 lesz.
- A nemrég megjelent 26.0.7 és 25.0.14 is sebezhető, ezeket is frissíteni kell.
- A 24-es és régebbi verziók nem kapnak javítást. A PaperCut szerint ez műszakilag nem kivitelezhető, ezért mielőbb újabb ágra kell váltani.
- A PaperCut Hive, a PaperCut Pocket, a Mobility Print és a Print Deploy nem érintett.

## Teendők a javításig

A gyártó azt kéri, hogy a szervereket semmilyen úton ne lehessen elérni a nyilvános internetről, fordított proxyn keresztül sem. Elismeri, hogy a leállítás fennakadást okozhat. A behatolás jeleit is keresni kell:

- ismeretlen rendszergazdai fiókok, illetve létrehozott, majd törölt fiókok
- váratlan változás a jogosultságokban, a szkennelési műveletekben vagy a Site Servereknél
- ismeretlen bővítmények a server/lib-ext mappában
- hiányzó, megcsonkított vagy átírt server.log fájlok
- megmagyarázhatatlan újraindulások és ismeretlen címekre irányuló kimenő kapcsolatok

Ha felmerül a feltörés gyanúja, el kell indítani az incidenskezelést, majd az alkalmazásszervert teljesen törölni kell, és tiszta mentésből újraépíteni.

## A második hullám néhány hónapon belül

Rövid időn belül ez a második MI-vel segített támadássorozat a PaperCut ügyfelei ellen. Augusztusban arról írtunk, hogy a támadók [távelérési eszközöket telepítettek a PaperCut szerverekre](/hu/articles/papercut-servers-remote-access/). A GreyNoise később arról számolt be, hogy egy feltehetően orosz ajkú szereplő több száz MI-ügynökkel legalább 440 PaperCut-telepítést tört fel 48 országban. Azt nem tudni, összefügg-e a két hullám.

A megjelenés után is sietni kell. A PaperCut szerint az iparági tapasztalat az, hogy automata botok 24-48 órán belül visszafejtik a javításokat, és támadást építenek rájuk.

## Mit jelent ez a vállalkozásodnak

Ha PaperCut NG-t vagy MF-et használsz, még ma ellenőrizd, hogy a webes felülete elérhető-e kívülről, és zárd le. Jelölj ki valakit, aki azonnal telepíti a frissítést, amint az megjelenik a termék frissítéskeresőjében. Ez magyar idő szerint december 29-én éjfélre esik. Ha a 24-es vagy régebbi verziónál tartasz, előbb a 26-osra való átállást szervezd meg, mert a javítás másképp nem jut el hozzád.

Források: [BleepingComputer](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/), [The Hacker News](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)
