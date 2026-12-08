---
title: "A SimpleHelp egyik hibáján át terjesztik a Djinn Stealert"
description: "A támadók a már javított CVE-2026-48558-at használják Windowsra, macOS-re és Linuxra írt kártevő telepítésére."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, sérülékenységek, kártevők]
date: 2026-06-30 13:45
---

Támadók a SimpleHelp távoli támogatási eszköz egy kritikus hibáját használják ki, hogy Djinn nevű új adatlopó programot telepítsenek, írta a Help Net Security 2026. június 30-án. A CVE-2026-48558 azonosítójú sebezhetőség lehetővé teszi, hogy a támadó megkerülje a hitelesítést egy internetről elérhető SimpleHelp szerveren, és átvegye egy technikus munkamenetét. Innen minden olyan gépre malware-t juttathat, amelyet a szerver kezel.

## A hiba

A SimpleHelp távfelügyeleti és -kezelési (RMM) eszköz, amelyet a menedzselt szolgáltatók (MSP-k) és a belső informatikai ügyfélszolgálatok használnak sok számítógép egyidejű támogatására és irányítására. A CVE-2026-48558 hitelesítés-megkerülési hiba az OIDC bejelentkezésben, vagyis az egyszeri bejelentkezési mechanizmusban. A Horizon3.ai kutatói 2026. június 12-én hozták nyilvánosságra a hibát technikai leírással és fertőzési jelekkel. Röviddel előtte javították.

Június 29-én a Blackpoint Cyber Adversary Pursuit Group csapata arról számolt be, hogy a hibát valódi támadásokban használják ki.

## Hogyan zajlott a támadás

A Blackpoint elemzése szerint a támadók a technikusi munkamenettel fájlokat töltöttek fel és programokat futtattak a felügyelt gépeken. Mivel az RMM-eszközöket éppen erre tervezték, a tevékenység szokásos támogatási munkamenetnek tűnt.

Az első lépés egy körülbelül 1,08 MB-os, összezavart Node.js-fájl volt, amelyet ártalmatlannak tűnő jquery.js névvel láttak el. Egy Cloudflare-en tárolt ideiglenes címről töltötték le, és a node.exe-vel futtatták. Ez a betöltő, amelyet a kutatók TaskWeavernek neveztek el, azonosítja a fertőzött gépet, és visszajelez, így a támadók eldönthetik, mit telepítsenek ezután. A végső kártevő a Djinn Stealer volt, amely a TaskWeaver összezavarási módszerét használja, és ugyanazt az RSA nyilvános kulcsot tartalmazza.

## Mit lop a Djinn

A Djinn Windowson, macOS-en és Linuxon is fut, és olyan titkokat céloz, amelyeket a fejlesztők és az informatikusok a gépükön tartanak:

- Felhőszolgáltatások hitelesítő adatai az AWS, az Azure, a Google Cloud, az Okta, a Vercel és sok más szolgáltatás esetében.
- Verziókezelő-hozzáférések és SSH-kulcsok.
- Csomagtárolók, például az npm, a PyPI és a Maven tokenjei.
- MI-kódolóasszisztensek konfigurációs fájljai, köztük a Claude, a Gemini és a Codex beállításai.
- Kriptovaluta-tárcák, valamint böngésző- és parancssori adatok.

A kutatók figyelmeztettek, hogy a kár túlélheti a fertőzést: a legsúlyosabb következmény akár azután is bekövetkezhet, hogy az eredeti gépet elkülönítették. Az ellopott felhőkulcsok és tokenek a visszavonásukig működnek.

## A válasz

A CISA felvette a CVE-2026-48558-at az aktívan kihasznált sebezhetőségek katalógusába. A 26-04-es kötelező működési irányelv szerint az amerikai szövetségi polgári hivataloknak július 7-ig kell alkalmazniuk a védekezést, és törvényszéki vizsgálatot kell végezniük az érintett rendszereken.

A SimpleHelpet használó MSP-knek és informatikai csapatoknak telepíteniük kell a javítást, korlátozniuk kell a szerver internetes elérését, és keresniük kell a korábbi behatolás jeleit. Akinek a gépét elérhették, cserélje le a felhőhozzáféréseket, az SSH-kulcsokat és a csomagtokeneket.

## Miért fontos

Az RMM-eszközök kedvelt célpontok, mert egyetlen feltört szerver sok ügyfélhez ad hozzáférést. Magát a SimpleHelpet 2025-ben zsarolóvírus-támadásokban is kihasználták. Egy olyan adatlopó, amely kifejezetten MI-asszisztensek beállításait és csomagtároló-tokeneket gyűjt, azt is mutatja, hogyan alkalmazkodnak a támadók a fejlesztői munkafolyamatokhoz, ahol egyetlen ellopott token ellátásilánc-támadáshoz vezethet.

Erről írt még a [BleepingComputer](https://bleepingcomputer.com/news/security/hackers-exploit-critical-simplehelp-flaw-deploy-new-djinn-infostealer-taskweaver-malware).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/simplehelp-vulnerability-exploited-cve-2026-48558/), 2026. június 30.
