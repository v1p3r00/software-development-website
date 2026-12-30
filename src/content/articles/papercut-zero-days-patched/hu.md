---
title: "Megjött a PaperCut javítása: a 26.0.8 és a 25.0.15 hét biztonsági hibát foltoz be"
description: "A frissítések a PaperCut NG és MF nyomtatószerverek támadott hibáit javítják. A 24-es és régebbi verzió nem kap foltot, a már bejutott támadót pedig keresni kell."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Irodai dolgozó az asztalánál egy csendes irodában"
coverCredit: "Fotó: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-hírek, security, software]
date: 2026-12-30 07:44
image: /articles/papercut-zero-days-patched/share-hu.jpg
---

A PaperCut kiadta az NG és MF nyomtatáskezelő szoftverhez ígért biztonsági frissítéseket. A 26.0.8-as és a 25.0.15-ös verzió hét sebezhetőséget javít, közülük kettő kritikus. A biztonsági közlemény 2026. december 29-i keltezésű. A támadók legfeljebb négy hibát kapcsoltak össze, így futtattak saját kódot az internetről elérhető szervereken.

A PaperCuttal cégek és iskolák felügyelik és számolják el a nyomtatást. December 25-én írtunk arról, hogy a gyártó a javítás megjelenéséig [a kitett szerverek lekapcsolását kérte](/hu/articles/papercut-ai-zero-day-attacks/).

## Mit javítanak a frissítések

Az NG és az MF minden verziója érintett Windowson, Linuxon és macOS-en is. A PaperCut Hive-ot, a Pocketet, a Mobility Printet és a Print Deployt ez a hét hiba nem érinti.

- **CVE-2026-160619, 9,2 pont a 10-ből, MF:** a nyomtatóeszközök illesztésén át távolról, belépés nélkül lehet kódot futtatni.
- **CVE-2026-160620, 9,2 pont a 10-ből, NG és MF:** regisztrálható olyan felhasználónév, amelyet a rendszer egy rendszergazda nevének vesz, és ezzel rendszergazdai jogot ad.
- **A másik öt hiba** 5,9 és 7,5 pont közötti. Korlátozott jogú felhasználók által olvasható vagy módosítható beállításokról, fájlok írásáról és olyan várakozó nyomtatásokról van szó, amelyeket egy kívülálló megnézhetett vagy törölhetett.

A PaperCut kevés, célzott támadásról tud. Azt még nem állapította meg, melyik hibákat kombinálták, és a hétből néhányra csak a vizsgálat közben derült fény.

## Melyik verziót telepítsd

- **26.x, legfeljebb 26.0.7:** a 26.0.8 kell, akkor is, ha a december 10-i frissítést már feltetted.
- **25.x, legfeljebb 25.0.14:** a 25.0.15 vagy a 26.0.8 kell. Linuxon és macOS-en a 26.0.8 az ajánlott, mert a 25.0.15-ből ott hiányzik néhány korábbi javítás.
- **24.x és régebbi:** nincs javítás, a 26.0.8-ra kell átállnod.

Figyelj a Release Station állomásokra, ahol a felhasználók a várakozó nyomtatásaikat veszik át. Ha külön gépen futnak, a frissítés után nem tudnak csatlakozni, hacsak előtte el nem végezted a december 10-i biztonsági lépéseket.

Ha nem tudsz rögtön frissíteni, tiltsd le a szerver elérését az internetről, fordított proxyn keresztül is, és a belső hálózaton is csak megbízható felhasználókat és eszközöket engedj hozzá.

## Kik találták meg a hibákat

A PaperCut biztonsági csoportok és az Anthropic tájékoztatása alapján AI-jal segített támadásokról írt. A The Hacker News szerint nyilvános bizonyíték nem mutatja, hogy a támadók melyik modellt használták, és a munka mekkora részét automatizálták. Az sem ismert, hogy ugyanaz a csoport áll-e a szeptemberben nyilvánosságra került kampány mögött, amelyben legalább 440 PaperCut-példányt törtek fel.

A cég Aharon Shuvax, az Echo Secure-nál dolgozó Ismail Kamran, az Anthropic Threats csapata és az Attack Delta munkáját köszöni meg.

## Mit jelent ez a vállalkozásodnak

A frissítés bezárja a réseket, de a már bent lévő támadót nem távolítja el. Ha a szervered elérhető volt az internetről, vizsgáld át, mielőtt lezárod az ügyet. Gyanús jelek:

- ismeretlen fiókok, vagy olyanok, amelyeket létrehoztak, majd gyorsan töröltek
- szkennelési műveletek vagy Site Serverek, amelyeket senki sem kért
- váratlan .jar fájlok a server/lib-ext mappában, ahol rendesen egy sincs
- hiányzó, megrövidült vagy átírt server.log
- megmagyarázhatatlan újraindulások és kapcsolatok ismeretlen címekre

Ha ilyet találsz, a PaperCut azt tanácsolja, hogy töröld és építsd újra az alkalmazásszervert, majd állíts vissza egy olyan mentést, amely a gyanús tevékenység előtt készült. Egy sebezhetőségkereső riasztása önmagában még nem bizonyít betörést, mert az ilyen eszközök csak a verziószámot nézik.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/papercut-ships-urgent-patches-after.html)
