---
title: "A Fleet 5 hétköznapi nyelvből készít konfigurációs profilokat, és MCP-szervert kapott"
description: "A nyílt forrású Fleet 5 eszközkezelő szöveges leírásból készít Apple- és Windows-profilokat, MCP-szervert kapott, és listázza a gépeken futó MI-eszközöket."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Irodai dolgozó az asztalánál egy csendes irodában"
coverCredit: "Fotó: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-hírek, nyílt forráskód, mesterséges intelligencia, eszközkezelés]
date: 2026-12-13 07:06
image: /articles/fleet-5-ai-device-management/share-hu.jpg
---

A nyílt forrású Fleet eszközkezelő platform kiadta a Fleet 5-öt, egy MI-asszisztensekre épülő főverziót. A cég december 8-án, kedden jelentette be, és közlése szerint már általánosan elérhető. A rendszergazdák hétköznapi angol nyelven leírhatják, milyen beállításokat szeretnének, a Fleet pedig ellenőrzött konfigurációs profilokat készít belőle Apple- és Windows-eszközökre. A 9to5Mac szombaton foglalkozott a kiadással, és úgy fogalmazott, hogy az MI ugyanúgy érkezik meg az Apple-eszközök kezelésébe, ahogy minden máshova.

## Leírod a beállítást, megkapod a profilt

A konfigurációs profilokkal juttatják el az informatikusok a beállításokat, például a Wi-Fi-t, a jelkódszabályokat, a korlátozásokat vagy a biztonsági alapbeállításokat a kezelt Macekre, iPhone-okra és Windows-gépekre. Kézzel ez általában hosszú beállítóoldalak végigkattintgatását vagy XML szerkesztését jelenti.

A Fleet 5 új profilkészítője szöveges leírásból állít elő profilt a Fleeten belül. Windows-oldalon a konfigurációsszolgáltatókat (CSP) és az ADMX-sablonokat is támogatja. „A Fleet 5-ben beírod, mit szeretnél, és tíz másodpercen belül elkészíti a konfigurációt” (In Fleet 5, you type in what you want to happen, and it generates configurations for you in less than 10 seconds), mondta Mike McNeil, a Fleet vezérigazgatója és társalapítója a cég bejelentésében.

## Claude, Copilot és más asszisztensek

A Fleet 5 beépített MCP-szervert kapott. Az MCP (Model Context Protocol) segítségével a támogatott MI-asszisztensek eszközadatokat kérdezhetnek le a Fleetből, így a rendszergazda jelentéskészítés helyett egyszerűen rákérdezhet az asszisztensnél.

Van egy Fleet MI-skill is, amely többek között a Claude, a Cursor, a Codex és a ChatGPT, valamint a GitHub és a Microsoft 365 Copilot asszisztenssel működik, és profilokat, szabályokat és jelentéseket készít. A skill a `fleetctl new` paranccsal létrehozott új GitOps-tárolókban alapból benne van. A 9to5Mac szerint a rendszergazdák a Microsoft Teamsben vagy a Slackben egy Fleet-botnak is írhatnak.

## Mi fut a dolgozók gépein

A kiadás a másik irányba is figyel. A Fleet 5 a szoftverleltárban listázza az MI-eszközöket és -skilleket, és megmutatja az egyes gépeken futó MI-ügynök-munkameneteket. Így az informatikusok láthatják, milyen MI-eszközöket használnak ténylegesen a munkatársak.

A Fleet a platformot is rendbe tette. Az 5-ös verzió egyszerűsíti az API-kat és a GitOps-beállítást, eltávolítja az elavult funkciókat, és dokumentált frissítési utat ad a Fleet 4-ről. A Fleet 4.96-hoz 2027. június 30-ig ad biztonsági javításokat a cég. A Fleet szerint az új funkciók az ingyenes változatban is elérhetők, és több mint 1300 szervezet használja a rendszert.

## Óvatosságra intő adatok

A Fleet saját, „Road to AI in IT” című kutatására hivatkozik, amely szerint az informatikai szervezetek 86 százaléka már most éles környezetbe engedi az MI által készített kimenetet, például konfigurációs profilokat, szkripteket és hibaelhárítási javaslatokat. A 9to5Mac megjegyzi, hogy az ellenőrzési és helyreállítási biztosítékok ezzel nem tartottak lépést, és azt javasolja, hogy minden MI által készített profilt nézzen át egy ember telepítés előtt.

## Mit jelent ez a vállalkozásodnak

A vegyes Mac- és Windows-géppark kezelésével foglalkozó kis informatikai csapatoknak időt spórolhat, ha leírásból készülnek a profilok, az ingyenes nyílt forrású változat pedig olcsóvá teszi a kipróbálást. A kimenetet úgy kezeld, mint egy pályakezdő kolléga kódját: nézz át minden generált profilt, próbáld ki egy kis tesztcsoporton, és tárold a profilokat verziókezelésben GitOps-szal, hogy gyorsan vissza lehessen állni. Mielőtt MCP-szervert kötsz egy MI-asszisztenshez, döntsd el, milyen eszközadatokat olvashat, és nézd meg, hová kerülnek ezek. Az új MI-leltárt mindenképp érdemes bekapcsolni, mert megmutatja, milyen MI-eszközök futnak már most a céges gépeken. Ha Fleet 4-et használsz, tervezd be az átállást, mielőtt 2027 közepén lejár a 4.96 biztonsági támogatása.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/12/ai-is-coming-to-apple-device-management-the-same-way-it-came-to-everything-else/), [Fleet](https://fleetdm.com/announcements/fleet-5-brings-ai-native-device-management-to-the-enterprise)
