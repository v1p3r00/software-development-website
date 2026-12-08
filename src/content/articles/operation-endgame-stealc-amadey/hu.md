---
title: "Az Endgame-művelet a StealC és az Amadey kártevőhálózatokat vette célba"
description: "A magáncégek közül a Microsoft és a Proofpoint is részt vett."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-06-24 18:15
---

Nemzetközi rendőrségi akció bénította meg a StealC és az Amadey kártevőhálózatokat. A Help Net Security 2026. június 24-i beszámolója szerint a régóta zajló Operation Endgame részeként végrehajtott akcióban több száz szervert állítottak le és több mint 41 millió euró kriptovagyont fagyasztottak be. A magánszféra partnerei között volt a Microsoft és a Proofpoint.

## Mit értek el

Az Europol szerint 326 szerver és 142 domain ellen léptek fel, ami súlyosan megbénította a kártevő terjesztési hálózatát. Több mint 41 millió euró, nagyjából 47 millió dollár értékű kapcsolódó kriptovagyont azonosítottak és fagyasztottak be. Az Europol azt is közölte, hogy a nyomozók közel 27 millió ellopott belépési adatot követtek nyomon.

Az Amadeyt és a StealC-t külön bűnözői csoportok készítették, de együtt használják őket. A Microsoft Digital Crimes Unit részéről Steven Masada szerint az Amadey segít a támadóknak hozzáférni az eszközökhöz, a StealC pedig jelszavakat és más érzékeny adatokat lop. A két kártevőcsalád csak 2026 májusának első két hetében több mint 140 ezer fertőzött számítógéphez köthető világszerte.

## A Microsoft jogi lépései

A Microsoft Digital Crimes Unit pert indított több feltételezett közreműködő ellen, köztük kártevő-szolgáltatást üzemeltetők és partnereik ellen, és leállította a kapcsolódó infrastruktúrát. Az amerikai RICO-törvényt használta, hogy egyetlen összeesküvésként kezelje őket. A Microsoft több mint 18 ezer áldozat számítógépet azonosított, megszüntette a bűnözők irányítását felettük, és távközlési cégekkel dolgozik az ügyfelek védelmén. [Fenyegetéselemzése](https://www.microsoft.com/en-us/security/blog/2026/06/24/stealc-and-amadey-breaking-down-infostealers-and-the-cybercrime-services-that-deliver-them/) kompromittáltsági jelzőket is tartalmaz.

## A kártevők belülről

A Proofpoint és az IBM X-Force kutatással segítette az akciót. Kihasználtak egy sebezhetőséget a StealC vezérlőpaneljében, kinyerték a konfigurációkat, és olyan emulátort építettek, amely StealC-botként viselkedik. Egy általuk megfigyelt esetben a StealC az XTinyLoadert juttatta a gépre, amely aztán letöltötte a LockBit Black zsarolóvírust. Ez a lánc megmutatja, hogyan lehet egy adatlopó fertőzés az első lépés egy zsarolóvírus-támadás felé.

## Egy nagyobb kampány része

Az akció egy 2026. június 18-i szakaszt követett, amikor Hollandia, Kanada, az Egyesült Államok és Németország hatóságai az Europol és az Eurojust támogatásával megbénították a SocGholish keretrendszert. Abban a szakaszban 106 szervert és domaint állítottak le, és közel 15 ezer feltört weboldalt tisztítottak meg. A SocGholish-ügy belépési adatai bekerültek a Have I Been Pwned szolgáltatásba. Egyelőre nem világos, hogy a mostani szakasz 27 millió adata is bekerül-e.

Az Europol [közleménye](https://www.europol.europa.eu/media-press/newsroom/news/global-cyber-strike-disrupts-socgholish-amadey-and-stealc-malware-networks) mindkét szakaszt bemutatja.

Erről írt még: [Proofpoint](https://www.proofpoint.com/us/blog/threat-insight/stealc-you-later-proofpoint-and-ibm-x-force-support-operation-endgame).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/06/24/operation-endgame-stealc-amadey-malware-disrupted/), 2026. június 24.
