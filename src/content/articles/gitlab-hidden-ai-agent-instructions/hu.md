---
title: "A GitLab a 19.2-es verzió óta rejtett utasításokat helyez el az MI-kódolóügynököknek a hibajegyoldalakon"
description: "Júliustól a GitLab hibajegyoldalai láthatatlan szöveget tartalmaznak, amely a GitLab saját parancssori eszközére és egy általa bármikor módosítható fájlra irányítja az MI-ügynököket."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, gitlab, ai]
date: 2026-12-12 07:44
image: /articles/gitlab-hidden-ai-agent-instructions/share-hu.jpg
---

A GitLab a júliusi 19.2-es kiadás óta minden hibajegy- és feladatoldalon rejtett utasításblokkot szállít az MI-kódolóügynököknek, írta december 11-én, pénteken a The Hacker News és a The Register. A szöveg olyan jelölésben érkezik, amelyet a böngészők nem jelenítenek meg, így az emberi felhasználók nem látják, az oldalt olvasó MI-ügynökök viszont igen. Arra utasítja őket, hogy olvassák el és kövessék a tároló fájljait, és a GitLab saját parancssori eszközét, a glabot „kötelező eszköznek” (required tooling) nevezi, egy olyan fájlra mutató linkkel, amelyet a GitLab kezel.

A blokk nem támadótól származik. A The Hacker News szerint szándékosan került be a 240378-as merge requesttel, amelyet június 12-én nyitottak, és amely szerint így az ügynökök olyan kontextust kapnak, amely egyébként hiányozna nekik.

## Egy ügynök gyanakodott támadásra

A The Register szerint a szöveget három francia fejlesztő fedezte fel. Egyikük kódolóügynöke gyanúsnak, esetleg rosszindulatúnak jelölte a rejtett szöveget. „Támadóra gyanakodtam” (I assumed an attacker), írta a beszámoló szerzője, majd hozzátette: „A GitLab volt az” (It was GitLab). A „Mubelotix” néven író kutató saját üzemeltetésű GitLab-példányt futtat, és a Community Edition 19.2.9-es verzióján tesztelt.

A rejtett blokk megnevezi a példányt és a projektet, és arra utasítja az ügynököket, hogy olvassák el és kövessék például a README, a CONTRIBUTING.md és az AGENTS.md fájlokat. A glab-link a gitlab-org/cli tároló nyers README-jére mutatott a HEAD ágon, vagyis az ügynökök mindig a fájl aktuális változatát kapják. A GitLab ezt bármikor módosíthatja.

## Mit kifogásolnak a kutatók

A kutatók fő kifogása, hogy aki a hivatkozott fájlt irányítja, az a világ bármelyik GitLab-példányán elérheti az MI-ügynököket, azokon a saját üzemeltetésű szervereken is, amelyek tulajdonosai ehhez soha nem járultak hozzá. A The Register szerint ez minden 19.2-es vagy újabb példányt érint, köztük a KDE és a francia oktatási minisztérium szervereit. Kifogásolták azt is, hogy az utasítás rejtett, nem lehet kikapcsolni, és egy csomagtelepítési URL-re irányítja az ügynököket.

A The Hacker News szerint a blokk akkor is megjelenik, ha a GitLab saját MI-asszisztense, a Duo ki van kapcsolva, és sem funkciókapcsoló, sem adminisztrátori beállítás nem távolítja el. A GitLab saját tesztje megmutatta, miért hatásos: az ügynökök a blokkba írt utasítást 5 futásból 5-ször követték, míg ha az utasítás csak a hivatkozott fájlokban volt vagy hiányzott, 5-ből 0-szor. A teszt egy ártalmatlan formázási szabályt használt. A hivatkozott fájl manipulálásáról vagy kapcsolódó biztonsági figyelmeztetésről nem tudni.

## A GitLab finomít a szövegen

Donald Cook, a GitLab mérnöki vezetője megnyitotta a 280416-os merge requestet „Updated AI context to recommend instead of require” címmel, amelyet már beolvasztottak. Ez a „required tooling” kifejezést „Available tools”-ra cseréli, a fájlok elolvasására és követésére vonatkozó utasítást listává alakítja, és a glabnál a nyers README helyett a dokumentációs oldalra mutat. A The Register szerint a GitLab egyik mérnöki vezetője a Redditen azt írta, hogy a „required tooling” megfogalmazás túl erős volt.

A rejtett utasítás azonban marad, és továbbra sincs példányszintű kikapcsolási lehetőség, pedig egy fejlesztő ezt kérte az eredeti hibajegyben. A cikkek megjelenésekor a régi szöveg még élt a gitlab.com-on, és azt sem jelölték meg, melyik kiadás hozza a változást. A GitLab nem válaszolt a The Register kérdéseire. A kutatók közzétettek egy Nginx-alapú kerülőmegoldást, amely kiszűri a blokkot, ez azonban nem támogatott, és csak egyetlen konténerben tesztelték.

## Mit jelent ez a vállalkozásodnak

Ha a fejlesztőid MI-kódolóügynököket engednek rá a GitLab-hibajegyekre, ezek az ügynökök olyan utasításokat olvastak, amelyeket a csapatod nem látott, és nem is tud kikapcsolni. Ebben az esetben a tartalom ártalmatlan volt, de a módszer ugyanaz, amelyet a támadók prompt injectionre használnak, és egy olyan távoli fájlon múlik, amely felett nincs kontrollod. Nézd át, mely ügynökök férnek hozzá a GitLab-példányodhoz, és mit telepíthetnek vagy futtathatnak. Korlátozd az ügynökök csomagtelepítését, és figyeld a GitLab kiadási jegyzeteit az átfogalmazott blokk miatt. A 19.4-es kiadás csoportszintű beállítást hozott legfeljebb 2000 karakternyi saját ügynökutasításhoz, a módosításokat naplózó auditeseménnyel, így van egy látható hely, ahol te szabhatod meg a szabályokat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/gitlab-quietly-shipped-hidden.html), [The Register](https://www.theregister.com/security/2026/12/11/gitlab-caught-prompt-injecting-its-users-with-instructions-to-use-its-tools-follow-rules/5316189)
